import type { DimensionUnit, PricingMode } from '$lib/shared/constants/catalog';

export interface QuoteCalculationInput {
	pricingMode: PricingMode;
	baseRatePaise: number;
	materialRatePerSqftPaise?: number;
	width: number;
	height: number;
	thicknessMm?: number;
	unit: DimensionUnit;
	quantity: number;
	/** Basis points: 10000 = 1.00x, 12500 = 1.25x */
	complexityMultiplierBps?: number;
	/** Per-unit or flat finishing charge in integer paise */
	finishingPaise?: number;
	/** Custom unit price in paise when pricingMode === 'custom' */
	customUnitPricePaise?: number;
	/** Line-level discount in integer paise */
	discountPaise?: number;
}

export interface QuoteCalculationResult {
	areaSqFt: number;
	areaSqM: number;
	billableUnits: number;
	unitRatePaise: number;
	baseAmountPaise: number;
	complexityAdjustedPaise: number;
	finishingTotalPaise: number;
	subtotalPaise: number;
	discountPaise: number;
	lineTotalPaise: number;
}

const SQFT_PER_SQM = 10.7639104167;

export function toFeet(value: number, unit: DimensionUnit): number {
	if (!Number.isFinite(value) || value <= 0) return 0;
	switch (unit) {
		case 'ft':
			return value;
		case 'in':
			return value / 12;
		case 'mm':
			return value / 304.8;
		case 'cm':
			return value / 30.48;
		case 'm':
			return value / 0.3048;
	}
}

export function calculateAreaSqFt(width: number, height: number, unit: DimensionUnit): number {
	const wFt = toFeet(width, unit);
	const hFt = toFeet(height, unit);
	return Math.round(wFt * hFt * 10000) / 10000;
}

/**
 * Pure integer-paise calculation engine shared across:
 * - Public quotation calculator
 * - Admin quotations
 * - Invoice line items
 * - Project costing
 */
export function calculateQuoteLine(input: QuoteCalculationInput): QuoteCalculationResult {
	const qty = Math.max(1, Math.trunc(Number.isFinite(input.quantity) ? input.quantity : 1));
	const baseRate = Math.max(0, Math.trunc(input.baseRatePaise));
	const materialRate = Math.max(0, Math.trunc(input.materialRatePerSqftPaise ?? 0));
	const complexityBps = Math.max(1000, Math.trunc(input.complexityMultiplierBps ?? 10000));
	const finishingPerQty = Math.max(0, Math.trunc(input.finishingPaise ?? 0));
	const requestedDiscount = Math.max(0, Math.trunc(input.discountPaise ?? 0));

	const areaSqFt = calculateAreaSqFt(input.width, input.height, input.unit);
	const areaSqM = Math.round((areaSqFt / SQFT_PER_SQM) * 10000) / 10000;

	let billableUnits = 1;
	let unitRatePaise = baseRate;
	let baseAmountPaise = 0;

	switch (input.pricingMode) {
		case 'per_sqft': {
			billableUnits = areaSqFt;
			unitRatePaise = baseRate + materialRate;
			baseAmountPaise = Math.round(areaSqFt * unitRatePaise * qty);
			break;
		}
		case 'per_sqm': {
			billableUnits = areaSqM;
			const materialPerSqm = Math.round(materialRate * SQFT_PER_SQM);
			unitRatePaise = baseRate + materialPerSqm;
			baseAmountPaise = Math.round(areaSqM * unitRatePaise * qty);
			break;
		}
		case 'per_piece': {
			billableUnits = qty;
			unitRatePaise = baseRate;
			baseAmountPaise = baseRate * qty;
			break;
		}
		case 'fixed': {
			billableUnits = 1;
			unitRatePaise = baseRate;
			baseAmountPaise = baseRate;
			break;
		}
		case 'custom': {
			const customRate = Math.max(0, Math.trunc(input.customUnitPricePaise ?? baseRate));
			billableUnits = qty;
			unitRatePaise = customRate;
			baseAmountPaise = customRate * qty;
			break;
		}
	}

	const complexityAdjustedPaise = Math.round((baseAmountPaise * complexityBps) / 10000);
	const finishingTotalPaise =
		input.pricingMode === 'fixed' ? finishingPerQty : finishingPerQty * qty;
	const subtotalPaise = complexityAdjustedPaise + finishingTotalPaise;
	const discountPaise = Math.min(requestedDiscount, subtotalPaise);
	const lineTotalPaise = subtotalPaise - discountPaise;

	return {
		areaSqFt,
		areaSqM,
		billableUnits,
		unitRatePaise,
		baseAmountPaise,
		complexityAdjustedPaise,
		finishingTotalPaise,
		subtotalPaise,
		discountPaise,
		lineTotalPaise
	};
}
