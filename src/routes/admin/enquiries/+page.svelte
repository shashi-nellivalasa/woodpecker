<script lang="ts">
	import { adminHref } from '$lib/shared/constants/routing';
	import { formatPaise } from '$lib/shared/formatters/currency';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const statuses = ['all', 'new', 'reviewed', 'quoted', 'closed'] as const;
</script>

<svelte:head>
	<title>Enquiries | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-bold">Enquiries</h1>
			<p class="text-xs text-slate-500">Website quotation requests and contact messages.</p>
		</div>

		<div class="flex flex-wrap gap-1.5">
			{#each statuses as st}
				<a
					href="?status={st}"
					class="rounded-md px-3 py-1.5 text-xs font-medium capitalize transition {data.statusFilter === st
						? 'bg-wood-primary text-white'
						: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}"
				>
					{st}
				</a>
			{/each}
		</div>
	</div>

	<div class="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
				<tr>
					<th class="px-4 py-3 font-semibold">Customer</th>
					<th class="px-4 py-3 font-semibold">Source</th>
					<th class="px-4 py-3 font-semibold">Status</th>
					<th class="px-4 py-3 font-semibold">Estimate</th>
					<th class="px-4 py-3 font-semibold">Date</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
				{#if data.enquiries.length === 0}
					<tr>
						<td colspan="5" class="px-4 py-8 text-center text-slate-500">No enquiries found.</td>
					</tr>
				{:else}
					{#each data.enquiries as enq}
						<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
							<td class="px-4 py-3 font-medium">
								<a
									href={adminHref(`/enquiries/${enq.id}`, data.isAdminSubdomain)}
									class="text-wood-primary hover:underline dark:text-wood-accent"
								>
									{enq.customerName ?? 'Unknown'}
								</a>
								{#if enq.customerPhone}
									<span class="block text-[11px] text-slate-500">{enq.customerPhone}</span>
								{/if}
							</td>
							<td class="px-4 py-3">{enq.source}</td>
							<td class="px-4 py-3 capitalize">{enq.status}</td>
							<td class="px-4 py-3 font-semibold">{formatPaise(enq.estimatedTotalPaise)}</td>
							<td class="px-4 py-3 text-slate-500">{enq.createdAt.slice(0, 10)}</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
