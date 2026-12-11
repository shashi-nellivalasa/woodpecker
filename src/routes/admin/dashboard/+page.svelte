<script lang="ts">
	import { formatPaise } from '$lib/shared/formatters/currency';
	import { adminHref } from '$lib/shared/constants/routing';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const presets = [
		{ id: 'today', label: 'Today' },
		{ id: 'week', label: 'This Week' },
		{ id: 'month', label: 'This Month' },
		{ id: 'fy', label: 'This FY' }
	] as const;
</script>

<svelte:head>
	<title>Dashboard | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-bold">Business Overview</h1>
			<p class="text-xs text-slate-500 dark:text-slate-400">
				Live figures from Cloudflare D1 ({data.fromInput} to {data.toInput})
			</p>
		</div>

		<form method="GET" class="flex flex-wrap items-center gap-2">
			{#each presets as p}
				<a
					href="?range={p.id}"
					class="rounded-md px-3 py-1.5 text-xs font-medium transition {data.range.preset === p.id
						? 'bg-wood-primary text-white'
						: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}"
				>
					{p.label}
				</a>
			{/each}

			<input type="hidden" name="range" value="custom" />
			<input
				type="date"
				name="from"
				value={data.fromInput}
				class="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
			/>
			<input
				type="date"
				name="to"
				value={data.toInput}
				class="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
			/>
			<button
				type="submit"
				class="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
			>
				Apply
			</button>
		</form>
	</div>

	<!-- KPI Grid -->
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Total Revenue (Period)</p>
			<p class="mt-2 text-2xl font-bold">{formatPaise(data.kpis.revenuePaise)}</p>
		</div>

		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Outstanding Invoices</p>
			<p class="mt-2 text-2xl font-bold text-amber-600">{formatPaise(data.kpis.outstandingPaise)}</p>
		</div>

		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Total Expenses (Period)</p>
			<p class="mt-2 text-2xl font-bold">{formatPaise(data.kpis.expensesPaise)}</p>
		</div>

		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Cash &amp; Bank Balance</p>
			<p class="mt-2 text-2xl font-bold">{formatPaise(data.kpis.cashBalancePaise)}</p>
		</div>

		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Inventory Valuation</p>
			<p class="mt-2 text-2xl font-bold">{formatPaise(data.kpis.inventoryValuationPaise)}</p>
		</div>

		<div class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<p class="text-xs font-medium text-slate-500">Pending Quotations</p>
			<p class="mt-2 text-2xl font-bold">{data.kpis.pendingQuotationsCount}</p>
		</div>
	</div>

	<!-- Recent Activity & Alerts -->
	<div class="grid gap-6 lg:grid-cols-2">
		<section class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<div class="mb-4 flex items-center justify-between">
				<h2 class="text-sm font-semibold">Recent Enquiries</h2>
				<a
					href={adminHref('/enquiries', data.isAdminSubdomain)}
					class="text-xs font-medium text-wood-primary hover:underline dark:text-wood-accent"
				>
					View all
				</a>
			</div>
			{#if data.recentEnquiries.length === 0}
				<p class="text-xs text-slate-500">No enquiries recorded yet.</p>
			{:else}
				<div class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.recentEnquiries as enq}
						<a
							href={adminHref(`/enquiries/${enq.id}`, data.isAdminSubdomain)}
							class="flex items-center justify-between py-2.5 text-xs hover:opacity-80"
						>
							<div>
								<p class="font-medium">{enq.customerName ?? 'Walk-in / Unknown'}</p>
								<p class="text-slate-500">{enq.source} • {enq.status}</p>
							</div>
							<span class="font-semibold">{formatPaise(enq.estimatedTotalPaise)}</span>
						</a>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-4 text-sm font-semibold">Low-Stock Alerts</h2>
			{#if data.lowStockAlerts.length === 0}
				<p class="text-xs text-slate-500">No low-stock alerts.</p>
			{:else}
				<div class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.lowStockAlerts as item}
						<div class="flex items-center justify-between py-2 text-xs">
							<span class="font-medium">{item.name}</span>
							<span class="text-red-600">
								{item.quantity} / min {item.minStockQty} {item.unit}
							</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-4 text-sm font-semibold">Recent Invoices</h2>
			{#if data.recentInvoices.length === 0}
				<p class="text-xs text-slate-500">No invoices created yet.</p>
			{:else}
				<div class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.recentInvoices as inv}
						<div class="flex items-center justify-between py-2 text-xs">
							<div>
								<p class="font-medium">{inv.invoiceNumber ?? 'Draft Invoice'}</p>
								<p class="text-slate-500">{inv.status}</p>
							</div>
							<span class="font-semibold">{formatPaise(inv.totalPaise)}</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-4 text-sm font-semibold">Recent Payments</h2>
			{#if data.recentPayments.length === 0}
				<p class="text-xs text-slate-500">No payments recorded yet.</p>
			{:else}
				<div class="divide-y divide-slate-100 dark:divide-slate-800">
					{#each data.recentPayments as pmt}
						<div class="flex items-center justify-between py-2 text-xs">
							<div>
								<p class="font-medium">{pmt.receiptNumber}</p>
								<p class="text-slate-500">{pmt.method} • {pmt.paymentDate}</p>
							</div>
							<span class="font-semibold">{formatPaise(pmt.amountPaise)}</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>
	</div>
</div>
