import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import {
	checkLoginRateLimit,
	clearFailedLogins,
	createSessionToken,
	recordFailedLogin,
	setSessionCookie,
	verifyPassword
} from '../../../lib/auth';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';
import { loginSchema } from '../../../lib/validation';

export const POST: APIRoute = async ({ request, cookies, clientAddress }) => {
	const ip = clientAddress || request.headers.get('x-forwarded-for') || 'unknown';
	const rateCheck = checkLoginRateLimit(ip);

	if (!rateCheck.allowed) {
		return new Response(
			JSON.stringify({
				error: `Too many failed attempts. Try again in ${rateCheck.retryAfterSeconds ?? 900} seconds.`
			}),
			{ status: 429, headers: { 'Content-Type': 'application/json' } }
		);
	}

	if (!isDatabaseConfigured()) {
		return new Response(
			JSON.stringify({ error: 'Database is not configured. Set MYSQL_URL in .env.' }),
			{ status: 503, headers: { 'Content-Type': 'application/json' } }
		);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' }
		});
	}

	const parsed = loginSchema.safeParse(body);
	if (!parsed.success) {
		return new Response(
			JSON.stringify({ error: parsed.error.issues[0]?.message || 'Invalid credentials.' }),
			{ status: 400, headers: { 'Content-Type': 'application/json' } }
		);
	}

	const email = parsed.data.email.toLowerCase();
	const password = parsed.data.password;

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			'SELECT id, email, password_hash FROM admins WHERE email = ? LIMIT 1',
			[email]
		);

		const admin = rows[0];
		if (!admin || !verifyPassword(password, String(admin.password_hash))) {
			recordFailedLogin(ip);
			return new Response(JSON.stringify({ error: 'Invalid email or password.' }), {
				status: 401,
				headers: { 'Content-Type': 'application/json' }
			});
		}

		clearFailedLogins(ip);
		const token = createSessionToken(Number(admin.id), String(admin.email));
		setSessionCookie(cookies, token);

		return new Response(JSON.stringify({ ok: true }), {
			status: 200,
			headers: { 'Content-Type': 'application/json' }
		});
	} catch {
		return new Response(JSON.stringify({ error: 'Authentication service error.' }), {
			status: 500,
			headers: { 'Content-Type': 'application/json' }
		});
	}
};
