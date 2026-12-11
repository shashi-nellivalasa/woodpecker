import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { hasPermission } from '$lib/server/auth/rbac';
import {
	getDashboardData,
	resolveDateRange,
	type DatePreset
} from '$lib/server/services/dashboard.service';

export const load: PageServerLoad = async ({ locals, platform, url }) => {
	if (!locals.user || !hasPermission(locals.user.roles, 'dashboard.view')) {
		throw error(403, 'Forbidden');
	}

	const presetParam = (url.searchParams.get('range') ?? 'month') as DatePreset;
	const validPreset: DatePreset = ['today', 'week', 'month', 'fy', 'custom'].includes(presetParam)
		? presetParam
		: 'month';

	const range = resolveDateRange(
		validPreset,
		url.searchParams.get('from'),
		url.searchParams.get('to')
	);

	const d1 = platform?.env?.DB;
	if (!d1) {
		return {
			range,
			fromInput: range.from.slice(0, 10),
			toInput: range.to.slice(0, 10),
			kpis: {
				revenuePaise: 0,
				outstandingPaise: 0,
				expensesPaise: 0,
				cashBalancePaise: 0,
				inventoryValuationPaise: 0,
				pendingQuotationsCount: 0
			},
			recentInvoices: [],
			recentPayments: [],
			recentEnquiries: [],
			lowStockAlerts: []
		};
	}

	const data = await getDashboardData(d1, range);
	return {
		range,
		fromInput: range.from.slice(0, 10),
		toInput: range.to.slice(0, 10),
		...data
	};
};
