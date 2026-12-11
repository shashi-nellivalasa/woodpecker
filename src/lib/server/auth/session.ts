import type { D1Database } from '@cloudflare/workers-types';
import type { Cookies } from '@sveltejs/kit';
import { and, eq, gt } from 'drizzle-orm';
import { getDb, schema } from '$lib/server/db';

export const SESSION_COOKIE_NAME = 'wp_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function toBase64Url(bytes: Uint8Array): string {
	let bin = '';
	for (const b of bytes) bin += String.fromCharCode(b);
	return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function hashSessionToken(token: string, secret = ''): Promise<string> {
	const enc = new TextEncoder();
	const digest = await crypto.subtle.digest('SHA-256', enc.encode(`${token}:${secret}`));
	return toBase64Url(new Uint8Array(digest));
}

export async function createSession(
	d1: D1Database,
	userId: string,
	options: { ipAddress?: string | null; userAgent?: string | null; secret?: string }
): Promise<{ token: string; sessionId: string; expiresAt: string }> {
	const db = getDb(d1);
	const raw = crypto.getRandomValues(new Uint8Array(32));
	const token = toBase64Url(raw);
	const tokenHash = await hashSessionToken(token, options.secret);
	const sessionId = crypto.randomUUID();
	const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();

	await db.insert(schema.sessions).values({
		id: sessionId,
		userId,
		tokenHash,
		expiresAt,
		ipAddress: options.ipAddress ?? null,
		userAgent: options.userAgent ?? null
	});

	return { token, sessionId, expiresAt };
}

export async function getSessionUser(d1: D1Database, token: string, secret = '') {
	if (!token) return null;
	const db = getDb(d1);
	const tokenHash = await hashSessionToken(token, secret);
	const now = new Date().toISOString();

	const row = await db
		.select({
			sessionId: schema.sessions.id,
			userId: schema.users.id,
			email: schema.users.email,
			name: schema.users.name,
			isActive: schema.users.isActive
		})
		.from(schema.sessions)
		.innerJoin(schema.users, eq(schema.sessions.userId, schema.users.id))
		.where(and(eq(schema.sessions.tokenHash, tokenHash), gt(schema.sessions.expiresAt, now)))
		.get();

	if (!row || !row.isActive) return null;

	const roleRows = await db
		.select({ name: schema.roles.name })
		.from(schema.userRoles)
		.innerJoin(schema.roles, eq(schema.userRoles.roleId, schema.roles.id))
		.where(eq(schema.userRoles.userId, row.userId));

	return {
		sessionId: row.sessionId,
		user: {
			id: row.userId,
			email: row.email,
			name: row.name,
			roles: roleRows.map((r) => r.name)
		}
	};
}

export async function deleteSession(d1: D1Database, sessionId: string) {
	const db = getDb(d1);
	await db.delete(schema.sessions).where(eq(schema.sessions.id, sessionId));
}

export function setSessionCookie(cookies: Cookies, token: string, isSecure: boolean) {
	cookies.set(SESSION_COOKIE_NAME, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: isSecure,
		maxAge: Math.floor(SESSION_TTL_MS / 1000)
	});
}

export function clearSessionCookie(cookies: Cookies) {
	cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}
