import type { D1Database } from '@cloudflare/workers-types';
import { and, desc, eq, inArray, isNotNull, isNull, like, or, sql } from 'drizzle-orm';
import { z } from 'zod';
import { getDb, schema } from '$lib/server/db';
import { logAudit } from '$lib/server/audit/audit.service';

export const customerInputSchema = z.object({
	name: z.string().trim().min(2, 'Customer name is required').max(120),
	phone: z.string().trim().max(20).optional().default(''),
	email: z.string().trim().email('Valid email required').optional().or(z.literal('')),
	notes: z.string().trim().max(1000).optional().default('')
});

export const addressInputSchema = z.object({
	type: z.enum(['billing', 'delivery']).default('billing'),
	line1: z.string().trim().min(2, 'Address line 1 is required').max(200),
	line2: z.string().trim().max(200).optional().default(''),
	city: z.string().trim().min(2, 'City is required').max(80),
	state: z.string().trim().min(2, 'State is required').max(80),
	postalCode: z.string().trim().min(4, 'Postal code is required').max(15)
});

export async function listCustomers(
	d1: D1Database,
	opts: { query?: string; archived?: boolean }
) {
	const db = getDb(d1);
	const conditions = [
		opts.archived ? isNotNull(schema.customers.archivedAt) : isNull(schema.customers.archivedAt)
	];

	const q = opts.query?.trim();
	if (q) {
		const pattern = `%${q}%`;
		conditions.push(
			or(
				like(schema.customers.name, pattern),
				like(schema.customers.phone, pattern),
				like(schema.customers.email, pattern)
			)!
		);
	}

	return db
		.select()
		.from(schema.customers)
		.where(and(...conditions))
		.orderBy(desc(schema.customers.createdAt))
		.limit(100);
}

export async function createCustomer(
	d1: D1Database,
	input: z.infer<typeof customerInputSchema>,
	actorId: string
) {
	const db = getDb(d1);
	const id = crypto.randomUUID();
	await db.insert(schema.customers).values({
		id,
		name: input.name,
		phone: input.phone || null,
		email: input.email || null,
		notes: input.notes || null
	});
	await logAudit(d1, {
		userId: actorId,
		action: 'customer.created',
		entityType: 'customer',
		entityId: id
	});
	return id;
}

export async function updateCustomer(
	d1: D1Database,
	id: string,
	input: z.infer<typeof customerInputSchema>,
	actorId: string
) {
	const db = getDb(d1);
	await db
		.update(schema.customers)
		.set({
			name: input.name,
			phone: input.phone || null,
			email: input.email || null,
			notes: input.notes || null,
			updatedAt: new Date().toISOString()
		})
		.where(eq(schema.customers.id, id));

	await logAudit(d1, {
		userId: actorId,
		action: 'customer.updated',
		entityType: 'customer',
		entityId: id
	});
}

export async function setCustomerArchived(
	d1: D1Database,
	id: string,
	archived: boolean,
	actorId: string
) {
	const db = getDb(d1);
	await db
		.update(schema.customers)
		.set({
			archivedAt: archived ? new Date().toISOString() : null,
			updatedAt: new Date().toISOString()
		})
		.where(eq(schema.customers.id, id));

	await logAudit(d1, {
		userId: actorId,
		action: archived ? 'customer.archived' : 'customer.restored',
		entityType: 'customer',
		entityId: id
	});
}

export async function addCustomerAddress(
	d1: D1Database,
	customerId: string,
	input: z.infer<typeof addressInputSchema>
) {
	const db = getDb(d1);
	await db.insert(schema.customerAddresses).values({
		id: crypto.randomUUID(),
		customerId,
		type: input.type,
		line1: input.line1,
		line2: input.line2 || null,
		city: input.city,
		state: input.state,
		postalCode: input.postalCode,
		isDefault: true
	});
}

export async function getCustomerProfile(d1: D1Database, id: string) {
	const db = getDb(d1);
	const customer = await db.select().from(schema.customers).where(eq(schema.customers.id, id)).get();
	if (!customer) return null;

	const [addresses, enquiries, quotations, projects, invoices, payments, outstandingRow] =
		await Promise.all([
			db.select().from(schema.customerAddresses).where(eq(schema.customerAddresses.customerId, id)),
			db
				.select()
				.from(schema.enquiries)
				.where(eq(schema.enquiries.customerId, id))
				.orderBy(desc(schema.enquiries.createdAt)),
			db
				.select()
				.from(schema.quotations)
				.where(eq(schema.quotations.customerId, id))
				.orderBy(desc(schema.quotations.createdAt)),
			db
				.select()
				.from(schema.projects)
				.where(eq(schema.projects.customerId, id))
				.orderBy(desc(schema.projects.createdAt)),
			db
				.select()
				.from(schema.invoices)
				.where(eq(schema.invoices.customerId, id))
				.orderBy(desc(schema.invoices.createdAt)),
			db
				.select()
				.from(schema.payments)
				.where(eq(schema.payments.customerId, id))
				.orderBy(desc(schema.payments.createdAt)),
			db
				.select({ total: sql<number>`coalesce(sum(${schema.invoices.balancePaise}), 0)` })
				.from(schema.invoices)
				.where(
					and(
						eq(schema.invoices.customerId, id),
						inArray(schema.invoices.status, ['issued', 'partially_paid', 'overdue'])
					)
				)
				.get()
		]);

	return {
		customer,
		addresses,
		enquiries,
		quotations,
		projects,
		invoices,
		payments,
		outstandingPaise: outstandingRow?.total ?? 0
	};
}
