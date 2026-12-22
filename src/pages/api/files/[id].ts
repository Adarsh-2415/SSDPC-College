import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';

interface FileRow extends RowDataPacket {
	filename: string;
	mime_type: string;
	data: Buffer;
}

export const GET: APIRoute = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id) || id <= 0) {
		return new Response('Invalid file ID', { status: 400 });
	}

	if (!isDatabaseConfigured()) {
		return new Response('Database not configured', { status: 503 });
	}

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<FileRow[]>(
			'SELECT filename, mime_type, data FROM uploaded_files WHERE id = ? LIMIT 1',
			[id]
		);

		const file = rows[0];
		if (!file || !file.data) {
			return new Response('File not found', { status: 404 });
		}

		const safeName = String(file.filename || 'file').replace(/["\r\n]/g, '');

		return new Response(new Uint8Array(file.data), {
			status: 200,
			headers: {
				'Content-Type': file.mime_type || 'application/octet-stream',
				'Content-Disposition': `inline; filename="${safeName}"`,
				'Cache-Control': 'public, max-age=31536000, immutable',
				'X-Content-Type-Options': 'nosniff'
			}
		});
	} catch {
		return new Response('Failed to load file', { status: 500 });
	}
};
