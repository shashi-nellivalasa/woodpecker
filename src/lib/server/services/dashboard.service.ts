import type { D1Database } from '@cloudflare/workers-types';
import { and, desc, eq, gte, inArray, lte, sql } from 'drizzle-orm';
import { getDb, schema } from '$lib/server/db';

export type DatePreset = 'today' | 'week' | 'month' | 'fy' | 'custom';

export function resolveDateRange(
	preset: DatePreset,
	customFrom?: string | null,
	customTo?: string | null
): { from: string; to: string; preset: DatePreset } {
	const now = new Date();
	const yyyy = now.getUTCFullYear();
	const mm = now.getUTCMonth();
	const dd = now.getUTCDate();

	const endOfDay = new Date(Date.UTC(yyyy, mm, dd, 23, 59, 59, 999)).toISOString();

	if (preset === 'custom' && customFrom && customTo) {
		return {
			from: `${customFrom}T00:00:00.000Z`,
			to: `${customTo}T23:59:59.999Z`,
			preset: 'custom'
		};
	}

	if (preset === 'today') {
		return {
			from: new Date(Date.UTC(yyyy, mm, dd, 0, 0, 0, 0)).toISOString(),
			to: endOfDay,
			preset: 'today'
		};
	}

	if (preset === 'week') {
		const day = now.getUTCDay();
		const diff = (day + 6) % 7; // Monday start
		return {
			from: new Date(Date.UTC(yyyy, mm, dd - diff, 0, 0, 0, 0)).toISOString(),
			to: endOfDay,
			preset: 'week'
		};
	}

	if (preset === 'fy') {
		// Indian FY: April 1 to March 31
		const fyStartYear = mm >= 3 ? yyyy : yyyy - 1;
		return {
			from: new Date(Date.UTC(fyStartYear, 3, 1, 0, 0, 0, 0)).toISOString(),
			to: endOfDay,
			preset: 'fy'
		};
	}

	// Default: this month
	return {
		from: new Date(Date.UTC(yyyy, mm, 1, 0, 0, 0, 0)).toISOString(),
		to: endOfDay,
		preset: 'month'
	};
}

export async function getDashboardData(
	d1: D1Database,
	range: { from: string; to: string }
) {
	const db = getDb(d1);

	const [
		revenueRow,
		outstandingRow,
		expenseRow,
		accountsOpeningRow,
		txInRow,
		txOutRow,
		inventoryValRow,
		pendingQuotesRow,
		recentInvoices,
		recentPayments,
		recentEnquiries,
		lowStockAlerts
	] = await Promise.all([
		db
			.select({ total: sql<number>`coalesce(sum(${schema.invoices.totalPaise}), 0)` })
			.from(schema.invoices)
			.where(
				and(
					inArray(schema.invoices.status, ['issued', 'partially_paid', 'paid']),
					gte(schema.invoices.createdAt, range.from),
					lte(schema.invoices.createdAt, range.to)
				)
			)
			.get(),
		db
			.select({ total: sql<number>`coalesce(sum(${schema.invoices.balancePaise}), 0)` })
			.from(schema.invoices)
			.where(inArray(schema.invoices.status, ['issued', 'partially_paid', 'overdue']))
			.get(),
		db
			.select({ total: sql<number>`coalesce(sum(${schema.expenses.amountPaise}), 0)` })
			.from(schema.expenses)
			.where(
				and(
					gte(schema.expenses.expenseDate, range.from.slice(0, 10)),
					lte(schema.expenses.expenseDate, range.to.slice(0, 10))
				)
			)
			.get(),
		db
			.select({
				total: sql<number>`coalesce(sum(${schema.financialAccounts.openingBalancePaise}), 0)`
			})
			.from(schema.financialAccounts)
			.where(eq(schema.financialAccounts.isActive, true))
			.get(),
		db
			.select({ total: sql<number>`coalesce(sum(${schema.financialTransactions.amountPaise}), 0)` })
			.from(schema.financialTransactions)
			.where(eq(schema.financialTransactions.direction, 'in'))
			.get(),
		db
			.select({ total: sql<number>`coalesce(sum(${schema.financialTransactions.amountPaise}), 0)` })
			.from(schema.financialTransactions)
			.where(eq(schema.financialTransactions.direction, 'out'))
			.get(),
		db
			.select({
				total: sql<number>`coalesce(sum(cast(${schema.stockBalances.quantity} * ${schema.stockBalances.avgCostPaise} as integer)), 0)`
			})
			.from(schema.stockBalances)
			.get(),
		db
			.select({ count: sql<number>`count(*)` })
			.from(schema.quotations)
			.where(inArray(schema.quotations.status, ['draft', 'sent']))
			.get(),
		db
			.select({
				id: schema.invoices.id,
				invoiceNumber: schema.invoices.invoiceNumber,
				status: schema.invoices.status,
				totalPaise: schema.invoices.totalPaise,
				balancePaise: schema.invoices.balancePaise,
				createdAt: schema.invoices.createdAt
			})
			.from(schema.invoices)
			.orderBy(desc(schema.invoices.createdAt))
			.limit(5),
		db
			.select({
				id: schema.payments.id,
				receiptNumber: schema.payments.receiptNumber,
				method: schema.payments.method,
				amountPaise: schema.payments.amountPaise,
				paymentDate: schema.payments.paymentDate
			})
			.from(schema.payments)
			.orderBy(desc(schema.payments.createdAt))
			.limit(5),
		db
			.select({
				id: schema.enquiries.id,
				source: schema.enquiries.source,
				status: schema.enquiries.status,
				estimatedTotalPaise: schema.enquiries.estimatedTotalPaise,
				createdAt: schema.enquiries.createdAt,
				customerName: schema.customers.name,
				customerPhone: schema.customers.phone
			})
			.from(schema.enquiries)
			.leftJoin(schema.customers, eq(schema.enquiries.customerId, schema.customers.id))
			.orderBy(desc(schema.enquiries.createdAt))
			.limit(5),
		db
			.select({
				materialId: schema.materials.id,
				name: schema.materials.name,
				unit: schema.materials.unit,
				quantity: schema.stockBalances.quantity,
				minStockQty: schema.materials.minStockQty
			})
			.from(schema.stockBalances)
			.innerJoin(schema.materials, eq(schema.stockBalances.materialId, schema.materials.id))
			.where(sql`${schema.stockBalances.quantity} <= ${schema.materials.minStockQty}`)
			.limit(8)
	]);

	const cashBalancePaise =
		(accountsOpeningRow?.total ?? 0) + (txInRow?.total ?? 0) - (txOutRow?.total ?? 0);

	return {
		kpis: {
			revenuePaise: revenueRow?.total ?? 0,
			outstandingPaise: outstandingRow?.total ?? 0,
			expensesPaise: expenseRow?.total ?? 0,
			cashBalancePaise,
			inventoryValuationPaise: inventoryValRow?.total ?? 0,
			pendingQuotationsCount: pendingQuotesRow?.count ?? 0
		},
		recentInvoices,
		recentPayments,
		recentEnquiries,
		lowStockAlerts
	};
}
