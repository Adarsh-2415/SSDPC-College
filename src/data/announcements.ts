import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../lib/db';

export type NoticeCategory = 'spotlight' | 'news';

export interface NoticeItem {
	id: string;
	title: string;
	category: NoticeCategory;
	department: string;
	publishedAt: string; // ISO date string, e.g. "2026-12-01"
	summary?: string;
	attachmentUrl?: string; // URL to PDF notice or circular
	externalUrl?: string; // Optional external portal link
	isNew?: boolean;
	isPinned?: boolean;
}

export interface NoticePanelConfig {
	key: NoticeCategory;
	heading: string;
	badgeLabel: string;
	emptyTitle: string;
	emptyDescription: string;
	footerNote: string;
}

export const noticePanelsConfig: Record<NoticeCategory, NoticePanelConfig> = {
	spotlight: {
		key: 'spotlight',
		heading: 'Spotlight',
		badgeLabel: 'Priority Highlights',
		emptyTitle: 'No spotlight items available.',
		emptyDescription: 'Updates published by the Department will appear here.',
		footerNote: 'Ready for Department & Admin Portal Spotlight Updates'
	},
	news: {
		key: 'news',
		heading: 'News & Announcements',
		badgeLabel: 'Latest Circulars',
		emptyTitle: 'No news or announcements available.',
		emptyDescription: 'Latest updates will appear here.',
		footerNote: 'Connected to Official Institutional Bulletin Feed'
	}
};

/**
 * Fetches live published notices from MySQL for the homepage NoticeHub.
 * Gracefully returns empty arrays if MYSQL_URL is not configured or DB is unreachable.
 */
export async function getPublishedNotices(): Promise<{
	spotlight: NoticeItem[];
	news: NoticeItem[];
}> {
	if (!isDatabaseConfigured()) {
		return { spotlight: [], news: [] };
	}

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			`SELECT id, title, category, department, summary,
				DATE_FORMAT(published_at, '%Y-%m-%d') AS publishedAt,
				attachment_url AS attachmentUrl,
				external_url AS externalUrl,
				is_new AS isNew,
				is_pinned AS isPinned
			FROM notices
			WHERE is_published = 1
			ORDER BY is_pinned DESC, published_at DESC, id DESC
			LIMIT 40`
		);

		const spotlight: NoticeItem[] = [];
		const news: NoticeItem[] = [];

		for (const r of rows) {
			const item: NoticeItem = {
				id: String(r.id),
				title: String(r.title),
				category: r.category === 'spotlight' ? 'spotlight' : 'news',
				department: String(r.department),
				publishedAt: String(r.publishedAt),
				summary: r.summary ? String(r.summary) : undefined,
				attachmentUrl: r.attachmentUrl ? String(r.attachmentUrl) : undefined,
				externalUrl: r.externalUrl ? String(r.externalUrl) : undefined,
				isNew: Boolean(r.isNew),
				isPinned: Boolean(r.isPinned)
			};

			if (item.category === 'spotlight') {
				spotlight.push(item);
			} else {
				news.push(item);
			}
		}

		return { spotlight, news };
	} catch {
		return { spotlight: [], news: [] };
	}
}

export function formatNoticeDate(isoDate: string): { day: string; monthYear: string } {
	const parsed = new Date(isoDate);
	if (Number.isNaN(parsed.getTime())) {
		return { day: '--', monthYear: '---' };
	}

	const day = parsed.toLocaleDateString('en-IN', { day: '2-digit' });
	const monthYear = parsed.toLocaleDateString('en-IN', {
		month: 'short',
		year: 'numeric'
	});

	return { day, monthYear };
}
