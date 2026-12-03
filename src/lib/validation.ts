import { z } from 'zod';

/**
 * Validates that an optional URL only uses safe http(s) or root-relative `/` paths.
 * Blocks `javascript:`, `data:`, `vbscript:`, etc.
 */
function isSafeUrl(val: string): boolean {
	if (!val) return true;
	if (val.startsWith('/') && !val.startsWith('//')) return true;
	try {
		const parsed = new URL(val);
		return parsed.protocol === 'https:' || parsed.protocol === 'http:';
	} catch {
		return false;
	}
}

const safeOptionalUrlSchema = z
	.string()
	.trim()
	.max(500, 'URL must be 500 characters or fewer')
	.refine(isSafeUrl, { message: 'Only https://, http://, or / relative URLs are allowed' })
	.optional()
	.or(z.literal(''));

export const loginSchema = z.object({
	email: z.string().trim().email('Valid email is required').max(255),
	password: z.string().min(1, 'Password is required').max(200)
});

export const attachmentItemSchema = z.object({
	name: z.string().trim().min(1).max(255),
	url: z.string().trim().min(1).max(500).refine(isSafeUrl, {
		message: 'Invalid attachment URL'
	})
});

export const noticeCreateSchema = z.object({
	title: z.string().trim().max(300).optional().default(''),
	category: z.enum(['spotlight', 'news']).optional().default('spotlight'),
	department: z.string().trim().max(120).optional().default(''),
	summary: z.string().trim().max(1000).optional().or(z.literal('')),
	publishedAt: z
		.string()
		.regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
		.optional()
		.or(z.literal('')),
	attachmentUrl: safeOptionalUrlSchema,
	attachments: z.array(attachmentItemSchema).max(10).optional().default([]),
	externalUrl: safeOptionalUrlSchema,
	isNew: z.boolean().optional().default(true),
	isPinned: z.boolean().optional().default(false),
	isPublished: z.boolean().optional().default(true)
});

export const noticeUpdateSchema = noticeCreateSchema.partial().extend({
	id: z.number().int().positive()
});
