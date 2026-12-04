import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';
import { sanitizeRichHtml } from '../../../lib/sanitize';

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

export const GET: APIRoute = async ({ url, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	const slug = (url.searchParams.get('slug') || '').trim().toLowerCase();
	if (!slug) return json({ error: 'Slug is required.' }, 400);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			'SELECT slug, title, eyebrow, subtitle, content_html AS contentHtml, updated_at AS updatedAt FROM page_contents WHERE slug = ? LIMIT 1',
			[slug]
		);
		return json({ page: rows[0] || null }, 200);
	} catch {
		return json({ error: 'Failed to load page content.' }, 500);
	}
};

export const PUT: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON.' }, 400);
	}

	const slug = typeof body.slug === 'string' ? body.slug.trim().toLowerCase() : '';
	const title = typeof body.title === 'string' ? body.title.trim().slice(0, 255) : '';
	const eyebrow = typeof body.eyebrow === 'string' ? body.eyebrow.trim().slice(0, 120) : '';
	const subtitle = typeof body.subtitle === 'string' ? body.subtitle.trim().slice(0, 500) : '';
	const rawHtml = typeof body.contentHtml === 'string' ? body.contentHtml : '';
	const action = body.action === 'publish' ? 'publish' : 'draft';

	if (!slug || !title) {
		return json({ error: 'Slug and title are required.' }, 400);
	}

	const cleanHtml = sanitizeRichHtml(rawHtml);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		if (action === 'publish') {
			await db.execute(
				`INSERT INTO page_contents (slug, title, eyebrow, subtitle, draft_html, content_html, status, updated_by)
				 VALUES (?, ?, ?, ?, ?, ?, 'published', ?)
				 ON DUPLICATE KEY UPDATE
					title = VALUES(title),
					eyebrow = VALUES(eyebrow),
					subtitle = VALUES(subtitle),
					draft_html = VALUES(draft_html),
					content_html = VALUES(content_html),
					status = 'published',
					updated_by = VALUES(updated_by)`,
				[slug, title, eyebrow || null, subtitle || null, cleanHtml, cleanHtml, locals.admin.email]
			);
			return json({ ok: true, status: 'published', message: 'Page published to live website!' }, 200);
		} else {
			await db.execute(
				`INSERT INTO page_contents (slug, title, eyebrow, subtitle, draft_html, status, updated_by)
				 VALUES (?, ?, ?, ?, ?, 'draft', ?)
				 ON DUPLICATE KEY UPDATE
					title = VALUES(title),
					eyebrow = VALUES(eyebrow),
					subtitle = VALUES(subtitle),
					draft_html = VALUES(draft_html),
					status = 'draft',
					updated_by = VALUES(updated_by)`,
				[slug, title, eyebrow || null, subtitle || null, cleanHtml, locals.admin.email]
			);
			return json({ ok: true, status: 'draft', message: 'Draft saved! (Not live yet)' }, 200);
		}
	} catch {
		return json({ error: 'Failed to save page content.' }, 500);
	}
};
