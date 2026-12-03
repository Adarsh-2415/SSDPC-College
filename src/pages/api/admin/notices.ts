import type { APIRoute } from 'astro';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool } from '../../../lib/db';
import { noticeCreateSchema, noticeUpdateSchema } from '../../../lib/validation';

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

export const GET: APIRoute = async ({ locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			`SELECT id, title, category, department, summary,
				DATE_FORMAT(published_at, '%Y-%m-%d') AS publishedAt,
				attachment_url AS attachmentUrl,
				external_url AS externalUrl,
				is_new AS isNew,
				is_pinned AS isPinned,
				is_published AS isPublished
			FROM notices
			ORDER BY is_pinned DESC, published_at DESC, id DESC`
		);

		const notices = rows.map((r) => {
			let attachments: { name: string; url: string }[] = [];
			const rawAtt = typeof r.attachmentUrl === 'string' ? r.attachmentUrl : '';
			if (rawAtt.startsWith('[')) {
				try {
					attachments = JSON.parse(rawAtt);
				} catch {
					attachments = [];
				}
			} else if (rawAtt) {
				attachments = [{ name: rawAtt.split('/').pop() || 'Document', url: rawAtt }];
			}
			return {
				...r,
				attachments,
				isNew: Boolean(r.isNew),
				isPinned: Boolean(r.isPinned),
				isPublished: Boolean(r.isPublished)
			};
		});

		return json({ notices }, 200);
	} catch {
		return json({ error: 'Failed to load notices.' }, 500);
	}
};

export const POST: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON request body.' }, 400);
	}

	const parsed = noticeCreateSchema.safeParse(body);
	if (!parsed.success) {
		return json({ error: parsed.error.issues[0]?.message || 'Validation failed.' }, 400);
	}

	const d = parsed.data;
	const publishedAt = d.publishedAt || new Date().toISOString().slice(0, 10);
	const serializedAttachment =
		d.attachments && d.attachments.length > 0
			? JSON.stringify(d.attachments)
			: d.attachmentUrl || null;

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [result] = await db.execute<ResultSetHeader>(
			`INSERT INTO notices
				(title, category, department, summary, published_at, attachment_url, external_url, is_new, is_pinned, is_published)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			[
				d.title || 'Untitled Notice',
				d.category,
				d.department || 'General',
				d.summary || null,
				publishedAt,
				serializedAttachment,
				d.externalUrl || null,
				d.isNew ? 1 : 0,
				d.isPinned ? 1 : 0,
				d.isPublished ? 1 : 0
			]
		);

		return json({ ok: true, id: result.insertId }, 201);
	} catch {
		return json({ error: 'Failed to create notice.' }, 500);
	}
};

export const PATCH: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON request body.' }, 400);
	}

	const parsed = noticeUpdateSchema.safeParse(body);
	if (!parsed.success) {
		return json({ error: parsed.error.issues[0]?.message || 'Validation failed.' }, 400);
	}

	const d = parsed.data;
	const fields: string[] = [];
	const values: (string | number | null)[] = [];

	if (d.title !== undefined) {
		fields.push('title = ?');
		values.push(d.title);
	}
	if (d.category !== undefined) {
		fields.push('category = ?');
		values.push(d.category);
	}
	if (d.department !== undefined) {
		fields.push('department = ?');
		values.push(d.department);
	}
	if (d.summary !== undefined) {
		fields.push('summary = ?');
		values.push(d.summary || null);
	}
	if (d.publishedAt !== undefined) {
		fields.push('published_at = ?');
		values.push(d.publishedAt);
	}
	if (d.attachmentUrl !== undefined) {
		fields.push('attachment_url = ?');
		values.push(d.attachmentUrl || null);
	}
	if (d.externalUrl !== undefined) {
		fields.push('external_url = ?');
		values.push(d.externalUrl || null);
	}
	if (d.isNew !== undefined) {
		fields.push('is_new = ?');
		values.push(d.isNew ? 1 : 0);
	}
	if (d.isPinned !== undefined) {
		fields.push('is_pinned = ?');
		values.push(d.isPinned ? 1 : 0);
	}
	if (d.isPublished !== undefined) {
		fields.push('is_published = ?');
		values.push(d.isPublished ? 1 : 0);
	}

	if (fields.length === 0) {
		return json({ error: 'No fields provided for update.' }, 400);
	}

	values.push(d.id);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		await db.execute(`UPDATE notices SET ${fields.join(', ')} WHERE id = ?`, values);
		return json({ ok: true }, 200);
	} catch {
		return json({ error: 'Failed to update notice.' }, 500);
	}
};

export const DELETE: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);

	let body: { id?: unknown };
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON request body.' }, 400);
	}

	const id = Number(body?.id);
	if (!Number.isInteger(id) || id <= 0) {
		return json({ error: 'Valid notice ID is required.' }, 400);
	}

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		await db.execute('DELETE FROM notices WHERE id = ?', [id]);
		return json({ ok: true }, 200);
	} catch {
		return json({ error: 'Failed to delete notice.' }, 500);
	}
};
