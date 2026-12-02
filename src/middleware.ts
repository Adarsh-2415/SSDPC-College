import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE_NAME, verifySessionToken } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
	const { pathname } = context.url;
	const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
	const isAdminApi = pathname.startsWith('/api/admin/');
	const isLoginRoute = pathname === '/admin/login' || pathname === '/api/admin/login';

	if (isAdminPage || isAdminApi) {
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
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

	return response;
});
