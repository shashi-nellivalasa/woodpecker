<script lang="ts">
	import { formatPaise } from '$lib/shared/formatters/currency';
	import { adminHref } from '$lib/shared/constants/routing';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const presets = [
		{ id: 'today', label: 'Today' },
		{ id: 'week', label: 'This week' },
		{ id: 'month', label: 'This month' },
		{ id: 'fy', label: 'This FY' }
	] as const;
</script>

<svelte:head>
	<title>Dashboard | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-medium">Overview</h1>
			<p class="mt-0.5 font-mono text-xs text-[#737373] tabular-nums dark:text-[#85858b]">
				{data.fromInput} to {data.toInput}
			</p>
		</div>

		<form method="GET" class="flex flex-wrap items-center gap-1.5">
			{#each presets as p}
				<a
					href="?range={p.id}"
					class="inline-flex h-8 items-center rounded-lg px-3 text-xs font-medium {data.range.preset === p.id
						? 'bg-[#171717] text-white dark:bg-[#ededed] dark:text-[#141415]'
						: 'border border-[#171717]/8 bg-white text-[#525252] hover:bg-[#f4f4f5] dark:border-white/8 dark:bg-[#19191b] dark:text-[#a1a1a6] dark:hover:bg-[#232325]'}"
				>
					{p.label}
				</a>
			{/each}

			<input type="hidden" name="range" value="custom" />
			<input
				type="date"
				name="from"
				value={data.fromInput}
				class="h-8 rounded-lg border border-[#171717]/10 bg-white px-2 text-xs tabular-nums dark:border-white/10 dark:bg-[#19191b]"
			/>
			<input
				type="date"
				name="to"
				value={data.toInput}
				class="h-8 rounded-lg border border-[#171717]/10 bg-white px-2 text-xs tabular-nums dark:border-white/10 dark:bg-[#19191b]"
			/>
			<button
				type="submit"
				class="h-8 rounded-lg border border-[#171717]/10 bg-white px-3 text-xs font-medium hover:bg-[#f4f4f5] dark:border-white/10 dark:bg-[#19191b] dark:hover:bg-[#232325]"
			>
				Apply
			</button>
		</form>
	</div>

	<!-- Primary KPIs -->
	<div class="grid gap-4 sm:grid-cols-3">
		<div class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Total revenue</p>
			<p class="mt-2 text-2xl font-medium tabular-nums">{formatPaise(data.kpis.revenuePaise)}</p>
		</div>

		<div class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Outstanding invoices</p>
			<p class="mt-2 text-2xl font-medium text-wood-accent-ink tabular-nums dark:text-wood-accent">
				{formatPaise(data.kpis.outstandingPaise)}
			</p>
		</div>

		<div class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Cash and bank balance</p>
			<p class="mt-2 text-2xl font-medium tabular-nums">{formatPaise(data.kpis.cashBalancePaise)}</p>
		</div>
	</div>

	<!-- Secondary Metrics -->
	<div class="grid gap-4 sm:grid-cols-3">
		<div class="rounded-xl border border-[#171717]/8 bg-white px-5 py-4 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Expenses (period)</p>
			<p class="mt-1 text-lg font-medium tabular-nums">{formatPaise(data.kpis.expensesPaise)}</p>
		</div>

		<div class="rounded-xl border border-[#171717]/8 bg-white px-5 py-4 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Inventory valuation</p>
			<p class="mt-1 text-lg font-medium tabular-nums">{formatPaise(data.kpis.inventoryValuationPaise)}</p>
		</div>

		<div class="rounded-xl border border-[#171717]/8 bg-white px-5 py-4 dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-xs text-[#737373] dark:text-[#85858b]">Pending quotations</p>
			<p class="mt-1 text-lg font-medium tabular-nums">{data.kpis.pendingQuotationsCount}</p>
		</div>
	</div>

	<!-- Activity & Alerts -->
	<div class="grid gap-6 lg:grid-cols-12">
		<section class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b] lg:col-span-7">
			<div class="mb-4 flex items-center justify-between">
				<h2 class="text-sm font-medium">Recent enquiries</h2>
				<a
					href={adminHref('/enquiries', data.isAdminSubdomain)}
					class="text-xs text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]"
				>
					View all
				</a>
			</div>
			{#if data.recentEnquiries.length === 0}
				<p class="text-xs text-[#737373] dark:text-[#85858b]">No enquiries recorded yet.</p>
			{:else}
				<div class="divide-y divide-[#171717]/6 dark:divide-white/6">
					{#each data.recentEnquiries as enq}
						<a
							href={adminHref(`/enquiries/${enq.id}`, data.isAdminSubdomain)}
							class="flex h-11 items-center justify-between text-xs hover:opacity-80"
						>
							<div>
								<p class="font-medium">{enq.customerName ?? 'Walk-in'}</p>
								<p class="text-[#737373] dark:text-[#85858b]">{enq.source} · {enq.status}</p>
							</div>
							<span class="font-mono font-medium tabular-nums">
								{formatPaise(enq.estimatedTotalPaise)}
							</span>
						</a>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b] lg:col-span-5">
			<h2 class="mb-4 text-sm font-medium">Low-stock alerts</h2>
			{#if data.lowStockAlerts.length === 0}
				<p class="text-xs text-[#737373] dark:text-[#85858b]">No low-stock alerts.</p>
			{:else}
				<div class="divide-y divide-[#171717]/6 dark:divide-white/6">
					{#each data.lowStockAlerts as item}
						<div class="flex h-10 items-center justify-between text-xs">
							<span class="font-medium">{item.name}</span>
							<span class="font-mono text-[#dc2626] tabular-nums dark:text-[#e5484d]">
								{item.quantity} / min {item.minStockQty} {item.unit}
							</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b] lg:col-span-6">
			<h2 class="mb-4 text-sm font-medium">Recent invoices</h2>
			{#if data.recentInvoices.length === 0}
				<p class="text-xs text-[#737373] dark:text-[#85858b]">No invoices created yet.</p>
			{:else}
				<div class="divide-y divide-[#171717]/6 dark:divide-white/6">
					{#each data.recentInvoices as inv}
						<div class="flex h-10 items-center justify-between text-xs">
							<div>
								<p class="font-medium">{inv.invoiceNumber ?? 'Draft invoice'}</p>
								<p class="text-[#737373] dark:text-[#85858b]">{inv.status}</p>
							</div>
							<span class="font-mono font-medium tabular-nums">{formatPaise(inv.totalPaise)}</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>

		<section class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b] lg:col-span-6">
			<h2 class="mb-4 text-sm font-medium">Recent payments</h2>
			{#if data.recentPayments.length === 0}
				<p class="text-xs text-[#737373] dark:text-[#85858b]">No payments recorded yet.</p>
			{:else}
				<div class="divide-y divide-[#171717]/6 dark:divide-white/6">
					{#each data.recentPayments as pmt}
						<div class="flex h-10 items-center justify-between text-xs">
							<div>
								<p class="font-medium">{pmt.receiptNumber}</p>
								<p class="text-[#737373] dark:text-[#85858b]">{pmt.method} · {pmt.paymentDate}</p>
							</div>
							<span class="font-mono font-medium tabular-nums">{formatPaise(pmt.amountPaise)}</span>
						</div>
					{/each}
				</div>
			{/if}
		</section>
	</div>
</div>
