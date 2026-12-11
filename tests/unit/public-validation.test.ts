import { describe, expect, it } from 'vitest';
import { contactRequestSchema, quoteRequestSchema } from '../../src/lib/server/validation/public';

describe('Public validation schemas', () => {
	it('accepts valid quote request', () => {
		const parsed = quoteRequestSchema.safeParse({
			name: 'Arjun Rao',
			phone: '+91 9876543210',
			email: '',
			notes: 'Teak main door',
			items: [
				{
					serviceId: 'srv-door-carving',
					materialId: 'mat-teak',
					width: 3.5,
					height: 7,
					thicknessMm: 35,
					unit: 'ft',
					quantity: 1,
					complexity: 'intricate',
					finishing: 'polish_ready'
				}
			]
		});
		expect(parsed.success).toBe(true);
	});

	it('rejects quote request with empty items', () => {
		const parsed = quoteRequestSchema.safeParse({
			name: 'Arjun Rao',
			phone: '9876543210',
			items: []
		});
		expect(parsed.success).toBe(false);
	});

	it('validates contact request', () => {
		const valid = contactRequestSchema.safeParse({
			name: 'Meera',
			phone: '9959412361',
			message: 'Need a jali partition for living room'
		});
		expect(valid.success).toBe(true);

		const shortMsg = contactRequestSchema.safeParse({
			name: 'Meera',
			phone: '9959412361',
			message: 'Hi'
		});
		expect(shortMsg.success).toBe(false);
	});
});
