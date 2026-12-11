import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { hasPermission } from '$lib/server/auth/rbac';
import {
	createCustomer,
	customerInputSchema,
	listCustomers
} from '$lib/server/services/customer.service';

export const load: PageServerLoad = async ({ locals, platform, url }) => {
	if (!locals.user || !hasPermission(locals.user.roles, 'customers.view')) {
		throw error(403, 'Forbidden');
	}

	const q = url.searchParams.get('q') ?? '';
	const archived = url.searchParams.get('status') === 'archived';
	const d1 = platform?.env?.DB;

	const customers = d1 ? await listCustomers(d1, { query: q, archived }) : [];
	return { customers, q, archived };
};

export const actions: Actions = {
	create: async ({ request, locals, platform }) => {
		if (!locals.user || !hasPermission(locals.user.roles, 'customers.write')) {
			return fail(403, { error: 'Forbidden' });
		}
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable' });

		const fd = await request.formData();
		const parsed = customerInputSchema.safeParse({
			name: String(fd.get('name') ?? ''),
			phone: String(fd.get('phone') ?? ''),
			email: String(fd.get('email') ?? ''),
			notes: String(fd.get('notes') ?? '')
		});
		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid customer data' });
		}

		await createCustomer(d1, parsed.data, locals.user.id);
		return { created: true };
	}
};
