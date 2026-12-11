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
			<h1 class="text-2xl font-medium">Enquiries</h1>
			<p class="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
				Website quotation requests and contact messages
			</p>
		</div>

		<div class="flex flex-wrap gap-1.5">
			{#each statuses as st}
				<a
					href="?status={st}"
					class="inline-flex h-8 items-center rounded-lg px-3 text-xs font-medium capitalize {data.statusFilter === st
						? 'bg-[#171717] text-white dark:bg-[#ededed] dark:text-[#141415]'
						: 'border border-[#171717]/8 bg-white text-[#525252] hover:bg-[#f4f4f5] dark:border-white/8 dark:bg-[#19191b] dark:text-[#a1a1a6] dark:hover:bg-[#232325]'}"
				>
					{st}
				</a>
			{/each}
		</div>
	</div>

	<div class="overflow-x-auto rounded-xl border border-[#171717]/8 bg-white dark:border-white/8 dark:bg-[#19191b]">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-[#171717]/8 bg-[#fafafa] text-[#737373] dark:border-white/8 dark:bg-[#141415] dark:text-[#85858b]">
				<tr>
					<th class="px-4 py-3 font-medium">Customer</th>
					<th class="px-4 py-3 font-medium">Source</th>
					<th class="px-4 py-3 font-medium">Status</th>
					<th class="px-4 py-3 font-medium text-right">Estimate</th>
					<th class="px-4 py-3 font-medium text-right">Date</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#171717]/6 dark:divide-white/6">
				{#if data.enquiries.length === 0}
					<tr>
						<td colspan="5" class="px-4 py-8 text-center text-[#737373] dark:text-[#85858b]">
							No enquiries found.
						</td>
					</tr>
				{:else}
					{#each data.enquiries as enq}
						<tr class="hover:bg-[#f4f4f5]/60 dark:hover:bg-[#232325]/60">
							<td class="px-4 py-3 font-medium">
								<a
									href={adminHref(`/enquiries/${enq.id}`, data.isAdminSubdomain)}
									class="hover:underline"
								>
									{enq.customerName ?? 'Unknown'}
								</a>
								{#if enq.customerPhone}
									<span class="block font-mono text-[11px] font-normal text-[#737373] tabular-nums dark:text-[#85858b]">
										{enq.customerPhone}
									</span>
								{/if}
							</td>
							<td class="px-4 py-3">{enq.source}</td>
							<td class="px-4 py-3 capitalize">{enq.status}</td>
							<td class="px-4 py-3 text-right font-mono font-medium tabular-nums">
								{formatPaise(enq.estimatedTotalPaise)}
							</td>
							<td class="px-4 py-3 text-right font-mono text-[#737373] tabular-nums dark:text-[#85858b]">
								{enq.createdAt.slice(0, 10)}
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
