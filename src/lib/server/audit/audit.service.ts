import type { D1Database } from '@cloudflare/workers-types';
import { getDb, schema } from '$lib/server/db';

export async function logAudit(
	d1: D1Database,
	input: {
		userId?: string | null;
		action: string;
		entityType: string;
		entityId: string;
		metadata?: Record<string, unknown>;
		ipAddress?: string | null;
	}
) {
	const db = getDb(d1);
	await db.insert(schema.auditLogs).values({
		id: crypto.randomUUID(),
		userId: input.userId ?? null,
		action: input.action,
		entityType: input.entityType,
		entityId: input.entityId,
		metadataJson: input.metadata ? JSON.stringify(input.metadata) : null,
		ipAddress: input.ipAddress ?? null
	});
}
