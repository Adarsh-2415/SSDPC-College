import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import {
	createSessionToken,
	hashPassword,
	setSessionCookie,
	verifyPassword
} from '../../../lib/auth';
import { ensureDatabaseSchema, getDbPool, isDatabaseConfigured } from '../../../lib/db';

function json(data: unknown, status = 200): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json' }
	});
}

export const POST: APIRoute = async ({ request, locals, cookies }) => {
	if (!locals.admin) return json({ error: 'Unauthorized' }, 401);
	if (!isDatabaseConfigured()) return json({ error: 'Database is not configured.' }, 503);

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON request body.' }, 400);
	}

	const { currentPassword, newPassword, confirmPassword } = (body ?? {}) as Record<string, unknown>;

	if (typeof currentPassword !== 'string' || !currentPassword) {
		return json({ error: 'Current password is required.' }, 400);
	}
	if (typeof newPassword !== 'string' || newPassword.length < 8 || newPassword.length > 200) {
		return json({ error: 'New password must be between 8 and 200 characters.' }, 400);
	}
	if (newPassword !== confirmPassword) {
		return json({ error: 'New password and confirmation do not match.' }, 400);
	}
	if (currentPassword === newPassword) {
		return json({ error: 'New password must be different from your current password.' }, 400);
	}

	try {
		await ensureDatabaseSchema();
		const db = getDbPool();
		const [rows] = await db.execute<RowDataPacket[]>(
			'SELECT id, email, password_hash FROM admins WHERE id = ? LIMIT 1',
			[locals.admin.adminId]
		);

		const admin = rows[0];
		if (!admin || !verifyPassword(currentPassword, String(admin.password_hash))) {
			return json({ error: 'Current password is incorrect.' }, 401);
		}

		const newHash = hashPassword(newPassword);
		await db.execute('UPDATE admins SET password_hash = ? WHERE id = ?', [
			newHash,
			locals.admin.adminId
		]);

		// Rotate session token after password change
		const freshToken = createSessionToken(Number(admin.id), String(admin.email));
		setSessionCookie(cookies, freshToken);

		return json({ ok: true, message: 'Password updated successfully.' }, 200);
	} catch {
		return json({ error: 'Failed to update password.' }, 500);
	}
};
