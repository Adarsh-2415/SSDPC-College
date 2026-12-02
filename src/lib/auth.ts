import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

export const SESSION_COOKIE_NAME = 'ssdpc_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export interface AdminSessionPayload {
	adminId: number;
	email: string;
	exp: number;
}

function getSessionSecret(): string {
	const secret = import.meta.env.SESSION_SECRET || process.env.SESSION_SECRET;
	if (!secret || secret.length < 32) {
		throw new Error(
			'SESSION_SECRET is missing or shorter than 32 characters. Set a strong random SESSION_SECRET in .env.'
		);
	}
	return secret;
}

/**
 * Hash a password using Node.js scrypt with a 16-byte random salt.
 */
export function hashPassword(password: string): string {
	const salt = crypto.randomBytes(16).toString('hex');
	const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
	return `${salt}:${derivedKey}`;
}

/**
 * Verify a password against a stored `salt:hash` string using constant-time comparison.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
	const parts = storedHash.split(':');
	if (parts.length !== 2) return false;
	const [salt, keyHex] = parts;
	if (!salt || !keyHex) return false;

	try {
		const keyBuffer = Buffer.from(keyHex, 'hex');
		const derivedBuffer = crypto.scryptSync(password, salt, 64);
		if (keyBuffer.length !== derivedBuffer.length) return false;
		return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
	} catch {
		return false;
	}
}

/**
 * Sign an admin session payload with HMAC-SHA256.
 */
export function createSessionToken(adminId: number, email: string): string {
	const payload: AdminSessionPayload = {
		adminId,
		email,
		exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
	};
	const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
	const sig = crypto
		.createHmac('sha256', getSessionSecret())
		.update(encoded)
		.digest('base64url');
	return `${encoded}.${sig}`;
}

/**
 * Verify an HMAC-SHA256 session token and check expiration.
 */
export function verifySessionToken(token: string | undefined): AdminSessionPayload | null {
	if (!token) return null;
	const dotIdx = token.indexOf('.');
	if (dotIdx <= 0) return null;

	const encoded = token.slice(0, dotIdx);
	const sig = token.slice(dotIdx + 1);
	if (!encoded || !sig) return null;

	try {
		const expectedSig = crypto
			.createHmac('sha256', getSessionSecret())
			.update(encoded)
			.digest('base64url');

		const sigBuf = Buffer.from(sig, 'utf8');
		const expectedBuf = Buffer.from(expectedSig, 'utf8');
		if (sigBuf.length !== expectedBuf.length) return null;
		if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

		const parsed = JSON.parse(
			Buffer.from(encoded, 'base64url').toString('utf8')
		) as AdminSessionPayload;

		if (
			typeof parsed.adminId !== 'number' ||
			typeof parsed.email !== 'string' ||
			typeof parsed.exp !== 'number'
		) {
			return null;
		}

		if (parsed.exp < Math.floor(Date.now() / 1000)) {
			return null;
		}

		return parsed;
	} catch {
		return null;
	}
}

export function setSessionCookie(cookies: AstroCookies, token: string): void {
	const isProd = import.meta.env.PROD || process.env.NODE_ENV === 'production';
	cookies.set(SESSION_COOKIE_NAME, token, {
		httpOnly: true,
		secure: isProd,
		sameSite: 'lax',
		path: '/',
		maxAge: SESSION_TTL_SECONDS
	});
}

export function clearSessionCookie(cookies: AstroCookies): void {
	cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

// ============================================================================
// In-Memory Brute-Force Rate Limiter (Per IP)
// ============================================================================
interface RateLimitEntry {
	attempts: number;
	lockedUntil: number;
	firstAttemptAt: number;
}

const loginAttempts = new Map<string, RateLimitEntry>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes lockout

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
	const now = Date.now();
	const entry = loginAttempts.get(ip);
	if (!entry) return { allowed: true };

	if (entry.lockedUntil > now) {
		return {
			allowed: false,
			retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000)
		};
	}

	if (now - entry.firstAttemptAt > WINDOW_MS) {
		loginAttempts.delete(ip);
		return { allowed: true };
	}

	return { allowed: true };
}

export function recordFailedLogin(ip: string): void {
	const now = Date.now();
	const existing = loginAttempts.get(ip);

	if (!existing || now - existing.firstAttemptAt > WINDOW_MS) {
		loginAttempts.set(ip, { attempts: 1, lockedUntil: 0, firstAttemptAt: now });
		return;
	}

	const nextAttempts = existing.attempts + 1;
	loginAttempts.set(ip, {
		attempts: nextAttempts,
		firstAttemptAt: existing.firstAttemptAt,
		lockedUntil: nextAttempts >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0
	});
}

export function clearFailedLogins(ip: string): void {
	loginAttempts.delete(ip);
}
