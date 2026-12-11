import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';
import { getDb, schema } from '$lib/server/db';
import { hasPermission } from '$lib/server/auth/rbac';
import { logAudit } from '$lib/server/audit/audit.service';

const statusSchema = z.enum(['new', 'reviewed', 'quoted', 'closed']);

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	if (!locals.user || !hasPermission(locals.user.roles, 'enquiries.view')) {
		throw error(403, 'Forbidden');
	}
	const d1 = platform?.env?.DB;
	if (!d1) throw error(503, 'Database unavailable');

	const db = getDb(d1);
	const enquiry = await db
		.select()
		.from(schema.enquiries)
		.where(eq(schema.enquiries.id, params.id))
		.get();
	if (!enquiry) throw error(404, 'Enquiry not found');

	const customer = enquiry.customerId
		? await db
				.select()
				.from(schema.customers)
				.where(eq(schema.customers.id, enquiry.customerId))
				.get()
		: null;

	const items = await db
		.select({
			id: schema.enquiryItems.id,
			width: schema.enquiryItems.width,
			height: schema.enquiryItems.height,
			thicknessMm: schema.enquiryItems.thicknessMm,
			dimensionUnit: schema.enquiryItems.dimensionUnit,
			quantity: schema.enquiryItems.quantity,
			calculatedPaise: schema.enquiryItems.calculatedPaise,
			serviceName: schema.services.name,
			materialName: schema.materials.name
		})
		.from(schema.enquiryItems)
		.leftJoin(schema.services, eq(schema.enquiryItems.serviceId, schema.services.id))
		.leftJoin(schema.materials, eq(schema.enquiryItems.materialId, schema.materials.id))
		.where(eq(schema.enquiryItems.enquiryId, enquiry.id));

	return { enquiry, customer, items };
};

export const actions: Actions = {
	updateStatus: async ({ params, request, locals, platform }) => {
		if (!locals.user || !hasPermission(locals.user.roles, 'enquiries.write')) {
			return fail(403, { error: 'Forbidden' });
		}
		const d1 = platform?.env?.DB;
		if (!d1) return fail(503, { error: 'Database unavailable' });

		const fd = await request.formData();
		const parsed = statusSchema.safeParse(String(fd.get('status') ?? ''));
		if (!parsed.success) return fail(400, { error: 'Invalid status' });

		const db = getDb(d1);
		await db
			.update(schema.enquiries)
			.set({ status: parsed.data, updatedAt: new Date().toISOString() })
			.where(eq(schema.enquiries.id, params.id));

		await logAudit(d1, {
			userId: locals.user.id,
			action: 'enquiry.status_updated',
			entityType: 'enquiry',
			entityId: params.id,
			metadata: { status: parsed.data }
		});

		return { updated: true };
	}
};
