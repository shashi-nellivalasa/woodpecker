import type { D1Database } from '@cloudflare/workers-types';
import { and, eq, gt, sql } from 'drizzle-orm';
import { getDb, schema } from '$lib/server/db';

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

/**
 * Checks recent failed login attempts for an IP or email using D1 audit_logs
 * so rate limiting persists across Cloudflare Worker isolates.
 */
export async function isLoginRateLimited(
	d1: D1Database,
	ipAddress: string | null
): Promise<boolean> {
	if (!ipAddress) return false;
	const db = getDb(d1);
	const windowStart = new Date(Date.now() - WINDOW_MS).toISOString();

	const row = await db
		.select({ count: sql<number>`count(*)` })
		.from(schema.auditLogs)
		.where(
			and(
				eq(schema.auditLogs.action, 'auth.login_failed'),
				eq(schema.auditLogs.ipAddress, ipAddress),
				gt(schema.auditLogs.createdAt, windowStart)
			)
		)
		.get();

	return (row?.count ?? 0) >= MAX_ATTEMPTS;
}
