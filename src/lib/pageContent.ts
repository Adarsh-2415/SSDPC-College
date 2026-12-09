import type { AstroCookies } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from './db';
import { sanitizeRichHtml } from './sanitize';
import { SESSION_COOKIE_NAME, verifySessionToken } from './auth';

export async function getCustomPageContentHtml(
	slug: string,
	cookies: AstroCookies,
	url: URL
): Promise<string> {
	if (!isDatabaseConfigured()) return '';

	const adminSession = verifySessionToken(cookies.get(SESSION_COOKIE_NAME)?.value);
	const isPreview = url.searchParams.get('preview') === '1' && Boolean(adminSession);

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			'SELECT draft_html AS draftHtml, content_html AS contentHtml FROM page_contents WHERE slug = ? LIMIT 1',
			[slug]
		);
		if (!rows[0]) return '';
		const raw = isPreview ? (rows[0].draftHtml || '') : (rows[0].contentHtml || '');
		return sanitizeRichHtml(String(raw));
	} catch {
		return '';
	}
}
