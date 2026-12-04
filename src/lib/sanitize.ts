/**
 * Sanitizes rich-text HTML saved from the admin editor before storing or rendering.
 * Strips <script>, inline event handlers (on*), and unsafe javascript:/data: URLs,
 * while preserving safe formatting, tables, images, links, and YouTube/Vimeo embeds.
 */
export function sanitizeRichHtml(html: string): string {
	if (!html) return '';

	return html
		// Remove script, style, object, embed, form tags and their contents
		.replace(/<\s*(script|style|object|embed|form)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
		.replace(/<\s*(script|style|object|embed|form)\b[^>]*\/?>/gi, '')
		// Remove inline event handlers like onclick="..." or onload='...'
		.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
		// Neutralize javascript: or vbscript: or data: (except data:image/) in href/src
		.replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:(?!image\/))[^"']*\2/gi, '$1="#"')
		// Restrict iframes to YouTube or Vimeo embeds only
		.replace(/<iframe\b([^>]*)>[\s\S]*?<\/iframe>/gi, (match, attrs: string) => {
			const srcMatch = attrs.match(/src\s*=\s*(["'])(https:\/\/(?:www\.)?(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)[^"']+)\1/i);
			if (!srcMatch) return '';
			return `<div class="aspect-video w-full my-4 rounded-2xl overflow-hidden border border-warm-sand"><iframe src="${srcMatch[2]}" class="w-full h-full" allowfullscreen loading="lazy"></iframe></div>`;
		});
}
