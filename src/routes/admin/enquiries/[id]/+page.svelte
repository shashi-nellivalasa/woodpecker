<script lang="ts">
	import { enhance } from '$app/forms';
	import { adminHref } from '$lib/shared/constants/routing';
	import { formatPaise } from '$lib/shared/formatters/currency';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Enquiry | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<a
				href={adminHref('/enquiries', data.isAdminSubdomain)}
				class="text-xs text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]"
			>
				&larr; Enquiries
			</a>
			<h1 class="mt-1 font-mono text-xl font-medium">#{data.enquiry.id.slice(0, 8)}</h1>
			<p class="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
				{data.enquiry.source} · Estimate
				<span class="font-mono font-medium text-[#171717] tabular-nums dark:text-[#ededed]">
					{formatPaise(data.enquiry.estimatedTotalPaise)}
				</span>
			</p>
		</div>

		<form method="POST" action="?/updateStatus" use:enhance class="flex items-center gap-2">
			<select
				name="status"
				value={data.enquiry.status}
				class="h-8 rounded-lg border border-[#171717]/10 bg-white px-2.5 text-xs dark:border-white/10 dark:bg-[#19191b]"
			>
				<option value="new">New</option>
				<option value="reviewed">Reviewed</option>
				<option value="quoted">Quoted</option>
				<option value="closed">Closed</option>
			</select>
			<button
				type="submit"
				class="h-8 rounded-lg bg-[#171717] px-3 text-xs font-medium text-white dark:bg-[#ededed] dark:text-[#141415]"
			>
				Update status
			</button>
		</form>
	</div>

	{#if data.customer}
		<div class="rounded-xl border border-[#171717]/8 bg-white p-5 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<h2 class="mb-2 text-sm font-medium">Customer</h2>
			<a
				href={adminHref(`/customers/${data.customer.id}`, data.isAdminSubdomain)}
				class="font-medium hover:underline"
			>
				{data.customer.name}
			</a>
			<p class="mt-1 font-mono text-[#737373] tabular-nums dark:text-[#85858b]">
				{data.customer.phone ?? ''} {data.customer.email ? `· ${data.customer.email}` : ''}
			</p>
		</div>
	{/if}

	{#if data.enquiry.notes}
		<div class="rounded-xl border border-[#171717]/8 bg-white p-5 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<h2 class="mb-2 text-sm font-medium">Notes</h2>
			<p class="whitespace-pre-wrap text-[#525252] dark:text-[#a1a1a6]">{data.enquiry.notes}</p>
		</div>
	{/if}

	<div class="overflow-x-auto rounded-xl border border-[#171717]/8 bg-white dark:border-white/8 dark:bg-[#19191b]">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-[#171717]/8 bg-[#fafafa] text-[#737373] dark:border-white/8 dark:bg-[#141415] dark:text-[#85858b]">
				<tr>
					<th class="px-4 py-3 font-medium">Service</th>
					<th class="px-4 py-3 font-medium">Material</th>
					<th class="px-4 py-3 font-medium">Dimensions</th>
					<th class="px-4 py-3 font-medium text-right">Qty</th>
					<th class="px-4 py-3 font-medium text-right">Calculated</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#171717]/6 dark:divide-white/6">
				{#if data.items.length === 0}
					<tr>
						<td colspan="5" class="px-4 py-6 text-center text-[#737373] dark:text-[#85858b]">
							No line items attached.
						</td>
					</tr>
				{:else}
					{#each data.items as item}
						<tr>
							<td class="px-4 py-3 font-medium">{item.serviceName ?? '—'}</td>
							<td class="px-4 py-3">{item.materialName ?? '—'}</td>
							<td class="px-4 py-3 font-mono tabular-nums">
								{item.width} × {item.height} {item.dimensionUnit} ({item.thicknessMm}mm)
							</td>
							<td class="px-4 py-3 text-right font-mono tabular-nums">{item.quantity}</td>
							<td class="px-4 py-3 text-right font-mono font-medium tabular-nums">
								{formatPaise(item.calculatedPaise)}
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
