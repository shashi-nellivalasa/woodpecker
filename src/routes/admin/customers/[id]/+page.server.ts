import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { hasPermission } from '$lib/server/auth/rbac';
import {
	addCustomerAddress,
	addressInputSchema,
	customerInputSchema,
	getCustomerProfile,
	setCustomerArchived,
	updateCustomer
} from '$lib/server/services/customer.service';

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	if (!locals.user || !hasPermission(locals.user.roles, 'customers.view')) {
		throw error(403, 'Forbidden');
	}
	const d1 = platform?.env?.DB;
	if (!d1) throw error(503, 'Database unavailable');

	const profile = await getCustomerProfile(d1, params.id);
	if (!profile) throw error(404, 'Customer not found');

	return profile;
};

export const actions: Actions = {
	update: async ({ params, request, locals, platform }) => {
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
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid input' });
		}

		await updateCustomer(d1, params.id, parsed.data, locals.user.id);
		return { updated: true };
	},

	toggleArchive: async ({ params, request, locals, platform }) => {
		if (!locals.user || !hasPermission(locals.user.roles, 'customers.write')) {
			return fail(403, { error: 'Forbidden' });
		}
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable' });

		const fd = await request.formData();
		const archive = fd.get('archive') === '1';
		await setCustomerArchived(d1, params.id, archive, locals.user.id);
		return { archivedChanged: true };
	},

	addAddress: async ({ params, request, locals, platform }) => {
		if (!locals.user || !hasPermission(locals.user.roles, 'customers.write')) {
			return fail(403, { error: 'Forbidden' });
		}
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable' });

		const fd = await request.formData();
		const parsed = addressInputSchema.safeParse({
			type: String(fd.get('type') ?? 'billing'),
			line1: String(fd.get('line1') ?? ''),
			line2: String(fd.get('line2') ?? ''),
			city: String(fd.get('city') ?? ''),
			state: String(fd.get('state') ?? ''),
			postalCode: String(fd.get('postalCode') ?? '')
		});
		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Invalid address' });
		}

		await addCustomerAddress(d1, params.id, parsed.data);
		return { addressAdded: true };
	}
};
