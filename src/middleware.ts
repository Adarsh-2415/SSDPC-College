import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE_NAME, verifySessionToken } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
	const { pathname } = context.url;
	const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
	const isAdminApi = pathname.startsWith('/api/admin/');
	const isLoginRoute = pathname === '/admin/login' || pathname === '/api/admin/login';

	if (isAdminPage || isAdminApi) {
		// CSRF / Same-Origin check for state-changing admin API requests
		const isMutatingMethod = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(context.request.method.toUpperCase());
		if (isAdminApi && isMutatingMethod) {
			const origin = context.request.headers.get('origin');
			const referer = context.request.headers.get('referer');
			const expectedHost = context.url.host;

			let isSameOrigin = false;
			if (origin) {
				try {
					isSameOrigin = new URL(origin).host === expectedHost;
				} catch {
					isSameOrigin = false;
				}
			} else if (referer) {
				try {
					isSameOrigin = new URL(referer).host === expectedHost;
				} catch {
					isSameOrigin = false;
				}
			}

			if (!isSameOrigin) {
				return new Response(JSON.stringify({ error: 'Forbidden: Invalid request origin' }), {
					status: 403,
					headers: { 'Content-Type': 'application/json' }
				});
			}
		}

		const token = context.cookies.get(SESSION_COOKIE_NAME)?.value;
		const session = verifySessionToken(token);

		if (isLoginRoute) {
			if (pathname === '/admin/login' && session) {
				return context.redirect('/admin', 302);
			}
		} else {
			if (!session) {
				if (isAdminApi) {
					return new Response(JSON.stringify({ error: 'Unauthorized' }), {
						status: 401,
						headers: { 'Content-Type': 'application/json' }
					});
				}
				return context.redirect('/admin/login', 302);
			}
			context.locals.admin = session;
		}
	}

	const response = await next();

	// Apply baseline security headers across all responses
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

	if (isAdminPage || isAdminApi) {
		response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
		response.headers.set('Pragma', 'no-cache');
	}

	return response;
});
