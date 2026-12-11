import { error } from '@sveltejs/kit';
import { desc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { getDb, schema } from '$lib/server/db';
import { hasPermission } from '$lib/server/auth/rbac';

export const load: PageServerLoad = async ({ locals, platform, url }) => {
	if (!locals.user || !hasPermission(locals.user.roles, 'enquiries.view')) {
		throw error(403, 'Forbidden');
	}

	const statusFilter = url.searchParams.get('status') ?? 'all';
	const d1 = platform?.env?.DB;
	if (!d1) return { enquiries: [], statusFilter };

	const db = getDb(d1);
	const query = db
		.select({
			id: schema.enquiries.id,
			source: schema.enquiries.source,
			status: schema.enquiries.status,
			estimatedTotalPaise: schema.enquiries.estimatedTotalPaise,
			createdAt: schema.enquiries.createdAt,
			customerId: schema.customers.id,
			customerName: schema.customers.name,
			customerPhone: schema.customers.phone
		})
		.from(schema.enquiries)
		.leftJoin(schema.customers, eq(schema.enquiries.customerId, schema.customers.id));

	const rows =
		statusFilter !== 'all'
			? await query
					.where(eq(schema.enquiries.status, statusFilter))
					.orderBy(desc(schema.enquiries.createdAt))
					.limit(100)
			: await query.orderBy(desc(schema.enquiries.createdAt)).limit(100);

	return { enquiries: rows, statusFilter };
};
