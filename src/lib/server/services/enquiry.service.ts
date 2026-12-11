import type { D1Database } from '@cloudflare/workers-types';
import { eq, or } from 'drizzle-orm';
import { getDb, schema } from '$lib/server/db';
import { calculateQuoteLine } from '$lib/server/calculations/quotation';
import type { ContactRequestInput, QuoteRequestInput } from '$lib/server/validation/public';
import { getPublicCatalog } from './public-catalog.service';

const COMPLEXITY_BPS = {
	standard: 10000,
	intricate: 12500,
	heavy_3d: 15000
} as const;

const FINISHING_PAISE = {
	none: 0,
	sanding: 2500,
	polish_ready: 7500
} as const;

async function findOrCreateCustomer(
	d1: D1Database,
	input: { name: string; phone: string; email?: string }
): Promise<string> {
	const db = getDb(d1);
	const cleanEmail = input.email?.trim() || null;

	const existing = await db
		.select({ id: schema.customers.id })
		.from(schema.customers)
		.where(
			cleanEmail
				? or(eq(schema.customers.phone, input.phone), eq(schema.customers.email, cleanEmail))
				: eq(schema.customers.phone, input.phone)
		)
		.get();

	if (existing) {
		return existing.id;
	}

	const customerId = crypto.randomUUID();
	await db.insert(schema.customers).values({
		id: customerId,
		name: input.name,
		phone: input.phone,
		email: cleanEmail
	});

	return customerId;
}

export async function createQuoteEnquiry(d1: D1Database, input: QuoteRequestInput) {
	const db = getDb(d1);
	const catalog = await getPublicCatalog(d1);

	const serviceMap = new Map(catalog.services.map((s) => [s.id, s]));
	const materialMap = new Map(catalog.materials.map((m) => [m.id, m]));

	let estimatedTotalPaise = 0;
	const computedItems = input.items.map((item) => {
		const service = serviceMap.get(item.serviceId);
		const material = materialMap.get(item.materialId);
		if (!service || !material) {
			throw new Error('Selected service or material is not available.');
		}

		const calc = calculateQuoteLine({
			pricingMode: service.pricingMode,
			baseRatePaise: service.baseRatePaise,
			materialRatePerSqftPaise: material.defaultRatePerSqftPaise,
			width: item.width,
			height: item.height,
			thicknessMm: item.thicknessMm,
			unit: item.unit,
			quantity: item.quantity,
			complexityMultiplierBps: COMPLEXITY_BPS[item.complexity],
			finishingPaise: FINISHING_PAISE[item.finishing]
		});

		estimatedTotalPaise += calc.lineTotalPaise;
		return {
			id: crypto.randomUUID(),
			serviceId: service.id,
			materialId: material.id,
			serviceName: service.name,
			materialName: material.name,
			width: item.width,
			height: item.height,
			thicknessMm: item.thicknessMm,
			dimensionUnit: item.unit,
			quantity: item.quantity,
			calculatedPaise: calc.lineTotalPaise,
			areaSqFt: calc.areaSqFt,
			notes: item.notes || null
		};
	});

	const customerId = await findOrCreateCustomer(d1, {
		name: input.name,
		phone: input.phone,
		email: input.email
	});

	const enquiryId = crypto.randomUUID();
	await db.insert(schema.enquiries).values({
		id: enquiryId,
		customerId,
		source: 'website_quote',
		status: 'new',
		estimatedTotalPaise,
		notes: input.notes || null
	});

	for (const item of computedItems) {
		await db.insert(schema.enquiryItems).values({
			id: item.id,
			enquiryId,
			serviceId: item.serviceId,
			materialId: item.materialId,
			width: item.width,
			height: item.height,
			thicknessMm: item.thicknessMm,
			dimensionUnit: item.dimensionUnit,
			quantity: item.quantity,
			calculatedPaise: item.calculatedPaise,
			notes: item.notes
		});
	}

	return {
		enquiryId,
		customerId,
		estimatedTotalPaise,
		items: computedItems
	};
}

export async function createContactEnquiry(d1: D1Database, input: ContactRequestInput) {
	const db = getDb(d1);
	const customerId = await findOrCreateCustomer(d1, {
		name: input.name,
		phone: input.phone,
		email: input.email
	});

	const enquiryId = crypto.randomUUID();
	await db.insert(schema.enquiries).values({
		id: enquiryId,
		customerId,
		source: 'contact_form',
		status: 'new',
		estimatedTotalPaise: 0,
		notes: `[${input.subject}] ${input.message}`
	});

	return { enquiryId, customerId };
}
