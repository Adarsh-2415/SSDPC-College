import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_EXTENSIONS = new Set([
	'.pdf',
	'.doc',
	'.docx',
	'.ppt',
	'.pptx',
	'.xls',
	'.xlsx',
	'.txt',
	'.jpg',
	'.jpeg',
	'.png'
]);

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

export const POST: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);

	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return json({ error: 'Invalid multipart form data.' }, 400);
	}

	const entries = formData.getAll('files');
	const files = entries.filter((entry): entry is File => entry instanceof File && entry.size > 0);

	if (files.length === 0) {
		return json({ error: 'No files provided.' }, 400);
	}

	const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'notices');
	await fs.mkdir(uploadDir, { recursive: true });

	const uploaded: { name: string; url: string }[] = [];

	for (const file of files) {
		if (file.size > MAX_FILE_SIZE) {
			return json(
				{ error: `File "${file.name}" exceeds the 2 MB maximum size limit.` },
				400
			);
		}

		const ext = path.extname(file.name).toLowerCase();
		if (!ALLOWED_EXTENSIONS.has(ext)) {
			return json(
				{ error: `File type "${ext || 'unknown'}" is not allowed.` },
				400
			);
		}

		const baseName = path
			.basename(file.name, ext)
			.replace(/[^a-zA-Z0-9_-]/g, '-')
			.slice(0, 60);
		const uniqueName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${baseName}${ext}`;
		const filePath = path.join(uploadDir, uniqueName);

		const buffer = Buffer.from(await file.arrayBuffer());
		await fs.writeFile(filePath, buffer);

		uploaded.push({
			name: file.name,
			url: `/uploads/notices/${uniqueName}`
		});
	}

	return json({ ok: true, files: uploaded }, 200);
};
