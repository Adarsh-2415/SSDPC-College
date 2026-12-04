import type { APIRoute } from 'astro';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';

const DEFAULT_SLIDES = [
	{
		image_url: '/DSC_0313.JPG',
		alt_text: 'S.S.D.P.C. Girls P.G. College Campus View',
		title: 'Academic Excellence & Campus Heritage',
		subtitle: 'Providing quality higher education for female students since 1966 in Roorkee.',
		sort_order: 1
	},
	{
		image_url: '/DSC_0385.JPG',
		alt_text: 'Students and Faculty at S.S.D.P.C. College',
		title: 'Empowering Women Through Education',
		subtitle: 'Cultivating leadership, critical inquiry, and cultural values for over 50 years.',
		sort_order: 2
	},
	{
		image_url: '/DSC_0429.JPG',
		alt_text: 'Campus Activities and Student Life',
		title: 'Vibrant Academic & Cultural Environment',
		subtitle: 'A supportive atmosphere fostering holistic intellectual and personal growth.',
		sort_order: 3
	},
	{
		image_url: '/DSC_0509.JPG',
		alt_text: 'Academic Facilities and Classrooms',
		title: 'Modern Classrooms & Learning Facilities',
		subtitle: 'State-of-the-art infrastructure designed for scholarly inquiry and engagement.',
		sort_order: 4
	},
	{
		image_url: '/DSC_0543.JPG',
		alt_text: 'College Event and Community Gathering',
		title: 'Tradition, Knowledge & Modern Horizons',
		subtitle: 'Affiliated to Sri Dev Suman Uttarakhand University with a proud legacy.',
		sort_order: 5
	}
];

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

async function seedIfEmpty() {
	const db = getDbPool();
	const [cntRows] = await db.execute<RowDataPacket[]>('SELECT COUNT(*) AS cnt FROM hero_slides');
	if (Number(cntRows[0]?.cnt ?? 0) === 0) {
		for (const s of DEFAULT_SLIDES) {
			await db.execute(
				'INSERT INTO hero_slides (image_url, alt_text, title, subtitle, sort_order, is_active) VALUES (?, ?, ?, ?, ?, 1)',
				[s.image_url, s.alt_text, s.title, s.subtitle, s.sort_order]
			);
		}
	}
}

export const GET: APIRoute = async ({ locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	try {
		await ensureDatabaseSchema();
		await seedIfEmpty();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			`SELECT id, image_url AS imageUrl, title, subtitle, alt_text AS altText, sort_order AS sortOrder, is_active AS isActive
			 FROM hero_slides
			 ORDER BY sort_order ASC, id ASC`
		);
		const slides = rows.map((r) => ({ ...r, isActive: Boolean(r.isActive) }));
		return json({ slides }, 200);
	} catch {
		return json({ error: 'Failed to load hero slides.' }, 500);
	}
};

export const POST: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON.' }, 400);
	}

	const imageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : '';
	if (!imageUrl || (!imageUrl.startsWith('/') && !imageUrl.startsWith('https://') && !imageUrl.startsWith('http://'))) {
		return json({ error: 'Valid image URL is required.' }, 400);
	}

	const title = typeof body.title === 'string' ? body.title.trim().slice(0, 200) : '';
	const subtitle = typeof body.subtitle === 'string' ? body.subtitle.trim().slice(0, 300) : '';
	const altText = typeof body.altText === 'string' ? body.altText.trim().slice(0, 255) : title || 'College Campus';
	const isActive = body.isActive !== false ? 1 : 0;

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [maxRows] = await db.execute<RowDataPacket[]>('SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM hero_slides');
		const nextOrder = Number(maxRows[0]?.maxOrder ?? 0) + 1;

		const [result] = await db.execute<ResultSetHeader>(
			'INSERT INTO hero_slides (image_url, title, subtitle, alt_text, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
			[imageUrl, title || null, subtitle || null, altText || null, nextOrder, isActive]
		);
		return json({ ok: true, id: result.insertId }, 201);
	} catch {
		return json({ error: 'Failed to add slide.' }, 500);
	}
};

export const PATCH: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON.' }, 400);
	}

	const id = Number(body.id);
	if (!Number.isInteger(id) || id <= 0) return json({ error: 'Valid slide id is required.' }, 400);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();

		// Reorder up or down
		if (body.direction === 'up' || body.direction === 'down') {
			const [allRows] = await db.execute<RowDataPacket[]>(
				'SELECT id, sort_order FROM hero_slides ORDER BY sort_order ASC, id ASC'
			);
			const idx = allRows.findIndex((r) => Number(r.id) === id);
			if (idx === -1) return json({ error: 'Slide not found.' }, 404);
			const swapIdx = body.direction === 'up' ? idx - 1 : idx + 1;
			if (swapIdx >= 0 && swapIdx < allRows.length) {
				const current = allRows[idx];
				const target = allRows[swapIdx];
				await db.execute('UPDATE hero_slides SET sort_order = ? WHERE id = ?', [target.sort_order, current.id]);
				await db.execute('UPDATE hero_slides SET sort_order = ? WHERE id = ?', [current.sort_order, target.id]);
			}
			return json({ ok: true }, 200);
		}

		// Toggle active or update text
		const updates: string[] = [];
		const params: unknown[] = [];

		if (typeof body.isActive === 'boolean') {
			updates.push('is_active = ?');
			params.push(body.isActive ? 1 : 0);
		}
		if (typeof body.title === 'string') {
			updates.push('title = ?');
			params.push(body.title.trim().slice(0, 200) || null);
		}
		if (typeof body.subtitle === 'string') {
			updates.push('subtitle = ?');
			params.push(body.subtitle.trim().slice(0, 300) || null);
		}
		if (typeof body.altText === 'string') {
			updates.push('alt_text = ?');
			params.push(body.altText.trim().slice(0, 255) || null);
		}

		if (updates.length === 0) return json({ error: 'No fields to update.' }, 400);
		params.push(id);
		await db.execute(`UPDATE hero_slides SET ${updates.join(', ')} WHERE id = ?`, params);
		return json({ ok: true }, 200);
	} catch {
		return json({ error: 'Failed to update slide.' }, 500);
	}
};

export const DELETE: APIRoute = async ({ request, locals }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database not configured.' }, 503);

	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON.' }, 400);
	}

	const id = Number(body.id);
	if (!Number.isInteger(id) || id <= 0) return json({ error: 'Valid slide id is required.' }, 400);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		await db.execute('DELETE FROM hero_slides WHERE id = ?', [id]);
		return json({ ok: true }, 200);
	} catch {
		return json({ error: 'Failed to delete slide.' }, 500);
	}
};
