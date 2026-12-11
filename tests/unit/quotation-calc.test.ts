import { describe, expect, it } from 'vitest';
import { calculateAreaSqFt, calculateQuoteLine } from '../../src/lib/shared/calculations/quotation';
import { formatPaise, formatPaiseCompact } from '../../src/lib/shared/formatters/currency';

describe('Quotation calculation engine (integer paise)', () => {
	it('converts ft, in, mm, cm, m to sq.ft accurately', () => {
		expect(calculateAreaSqFt(4, 7, 'ft')).toBe(28);
		expect(calculateAreaSqFt(24, 36, 'in')).toBe(6);
		expect(calculateAreaSqFt(304.8, 304.8, 'mm')).toBe(1);
		expect(calculateAreaSqFt(30.48, 60.96, 'cm')).toBe(2);
		expect(calculateAreaSqFt(1, 1, 'm')).toBeCloseTo(10.7639, 3);
	});

	it('calculates per_sqft with complexity, finishing, quantity, and discount in paise', () => {
		const res = calculateQuoteLine({
			pricingMode: 'per_sqft',
			baseRatePaise: 15000, // ₹150/sqft
			materialRatePerSqftPaise: 12000, // ₹120/sqft
			width: 4,
			height: 5,
			unit: 'ft', // 20 sqft
			quantity: 2,
			complexityMultiplierBps: 12500, // 1.25x
			finishingPaise: 5000, // ₹50 per qty = ₹100
			discountPaise: 10000 // ₹100 discount
		});

		// base = 20 * (15000 + 12000) * 2 = 1,080,000 paise
		expect(res.baseAmountPaise).toBe(1080000);
		// complexity = 1,080,000 * 1.25 = 1,350,000
		expect(res.complexityAdjustedPaise).toBe(1350000);
		// finishing = 5000 * 2 = 10,000
		expect(res.finishingTotalPaise).toBe(10000);
		expect(res.subtotalPaise).toBe(1360000);
		expect(res.lineTotalPaise).toBe(1350000);
	});

	it('clamps discount so lineTotalPaise never goes negative', () => {
		const res = calculateQuoteLine({
			pricingMode: 'fixed',
			baseRatePaise: 50000,
			width: 1,
			height: 1,
			unit: 'ft',
			quantity: 3,
			discountPaise: 999999
		});
		expect(res.lineTotalPaise).toBe(0);
		expect(res.discountPaise).toBe(50000);
	});

	it('supports per_piece and custom pricing modes', () => {
		const piece = calculateQuoteLine({
			pricingMode: 'per_piece',
			baseRatePaise: 250000,
			width: 3,
			height: 7,
			unit: 'ft',
			quantity: 2
		});
		expect(piece.lineTotalPaise).toBe(500000);

		const custom = calculateQuoteLine({
			pricingMode: 'custom',
			baseRatePaise: 10000,
			customUnitPricePaise: 75000,
			width: 2,
			height: 2,
			unit: 'ft',
			quantity: 3
		});
		expect(custom.lineTotalPaise).toBe(225000);
	});

	it('formats paise into INR strings', () => {
		expect(formatPaise(100000)).toBe('₹1,000.00');
		expect(formatPaise(25050)).toBe('₹250.50');
		expect(formatPaiseCompact(100000)).toBe('₹1,000');
		expect(formatPaiseCompact(25050)).toBe('₹250.50');
	});
});
