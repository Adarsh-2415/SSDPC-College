import type { APIRoute } from 'astro';
import type { ResultSetHeader } from 'mysql2/promise';
import path from 'node:path';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const MIME_BY_EXT: Record<string, string> = {
	'.pdf': 'application/pdf',
	'.doc': 'application/msword',
	'.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'.ppt': 'application/vnd.ms-powerpoint',
	'.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
	'.xls': 'application/vnd.ms-excel',
	'.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'.txt': 'text/plain; charset=utf-8',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.png': 'image/png'
};

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

export const POST: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database is not configured.' }, 503);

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

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const uploaded: { name: string; url: string }[] = [];

		for (const file of files) {
			if (file.size > MAX_FILE_SIZE) {
				return json(
					{ error: `File "${file.name}" exceeds the 2 MB maximum size limit.` },
					400
				);
			}

			const ext = path.extname(file.name).toLowerCase();
			const mimeType = MIME_BY_EXT[ext];
			if (!mimeType) {
				return json(
					{ error: `File type "${ext || 'unknown'}" is not allowed.` },
					400
				);
			}

			const buffer = Buffer.from(await file.arrayBuffer());
			const safeFilename = path.basename(file.name).slice(0, 255);

			const [result] = await db.execute<ResultSetHeader>(
				'INSERT INTO uploaded_files (filename, mime_type, size_bytes, data) VALUES (?, ?, ?, ?)',
				[safeFilename, mimeType, file.size, buffer]
			);

			uploaded.push({
				name: file.name,
				url: `/api/files/${result.insertId}`
			});
		}

		return json({ ok: true, files: uploaded }, 200);
	} catch {
		return json({ error: 'Failed to store uploaded file in database.' }, 500);
	}
};
