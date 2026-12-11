import { eq, sql } from 'drizzle-orm';
import type { LayoutServerLoad } from './$types';
import { getDb, schema } from '$lib/server/db';

export const load: LayoutServerLoad = async ({ locals, platform, cookies, url }) => {
	const isLogin = url.pathname === '/admin/login';
	let newEnquiriesCount = 0;
	let lowStockCount = 0;

	if (!isLogin && locals.user && platform?.env?.DB) {
		const db = getDb(platform.env.DB);
		const [enqRow, lowStockRow] = await Promise.all([
			db
				.select({ count: sql<number>`count(*)` })
				.from(schema.enquiries)
				.where(eq(schema.enquiries.status, 'new'))
				.get(),
			db
				.select({ count: sql<number>`count(*)` })
				.from(schema.stockBalances)
				.innerJoin(schema.materials, eq(schema.stockBalances.materialId, schema.materials.id))
				.where(sql`${schema.stockBalances.quantity} <= ${schema.materials.minStockQty}`)
				.get()
		]);
		newEnquiriesCount = enqRow?.count ?? 0;
		lowStockCount = lowStockRow?.count ?? 0;
	}

	return {
		user: locals.user,
		isAdminSubdomain: locals.isAdminSubdomain,
		theme: cookies.get('wp_theme') === 'dark' ? 'dark' : 'light',
		notifications: {
			newEnquiriesCount,
			lowStockCount
		}
	};
};
