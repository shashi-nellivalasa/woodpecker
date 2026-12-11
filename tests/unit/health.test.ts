import { describe, expect, it } from 'vitest';
import { GET } from '../../src/routes/api/health/+server';
import * as schema from '../../src/lib/server/db/schema';

describe('Phase 1 foundation', () => {
	it('returns ok from /api/health without D1 bound in unit test', async () => {
		const res = await GET({ platform: undefined } as Parameters<typeof GET>[0]);
		expect(res.status).toBe(200);
		const body = (await res.json()) as {
			status: string;
			service: string;
			database: string;
			r2: string;
		};
		expect(body.status).toBe('ok');
		expect(body.service).toBe('woodpecker-platform');
		expect(body.database).toBe('unavailable');
		expect(body.r2).toBe('unavailable');
	});

	it('exports core Drizzle schema tables', () => {
		expect(schema.businessSettings).toBeDefined();
		expect(schema.users).toBeDefined();
		expect(schema.customers).toBeDefined();
		expect(schema.quotations).toBeDefined();
		expect(schema.invoices).toBeDefined();
		expect(schema.invoiceSequences).toBeDefined();
		expect(schema.payments).toBeDefined();
		expect(schema.paymentAllocations).toBeDefined();
		expect(schema.stockMovements).toBeDefined();
		expect(schema.portfolioProjects).toBeDefined();
	});
});
