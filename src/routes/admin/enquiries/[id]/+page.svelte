<script lang="ts">
	import { enhance } from '$app/forms';
	import { adminHref } from '$lib/shared/constants/routing';
	import { formatPaise } from '$lib/shared/formatters/currency';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Enquiry Details | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<a
				href={adminHref('/enquiries', data.isAdminSubdomain)}
				class="text-xs text-slate-500 hover:underline"
			>
				&larr; Back to Enquiries
			</a>
			<h1 class="mt-1 text-2xl font-bold">Enquiry #{data.enquiry.id.slice(0, 8)}</h1>
			<p class="text-xs text-slate-500">
				Source: {data.enquiry.source} • Estimate:
				<strong>{formatPaise(data.enquiry.estimatedTotalPaise)}</strong>
			</p>
		</div>

		<form method="POST" action="?/updateStatus" use:enhance class="flex items-center gap-2">
			<select
				name="status"
				value={data.enquiry.status}
				class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
			>
				<option value="new">New</option>
				<option value="reviewed">Reviewed</option>
				<option value="quoted">Quoted</option>
				<option value="closed">Closed</option>
			</select>
			<button type="submit" class="rounded-md bg-wood-primary px-3 py-1.5 text-xs font-semibold text-white">
				Update Status
			</button>
		</form>
	</div>

	{#if data.customer}
		<div class="rounded-lg border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-2 text-sm font-semibold">Customer</h2>
			<a
				href={adminHref(`/customers/${data.customer.id}`, data.isAdminSubdomain)}
				class="font-medium text-wood-primary hover:underline dark:text-wood-accent"
			>
				{data.customer.name}
			</a>
			<p class="mt-1 text-slate-500">
				{data.customer.phone ?? ''} {data.customer.email ? `• ${data.customer.email}` : ''}
			</p>
		</div>
	{/if}

	{#if data.enquiry.notes}
		<div class="rounded-lg border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900">
			<h2 class="mb-2 text-sm font-semibold">Notes / Message</h2>
			<p class="whitespace-pre-wrap">{data.enquiry.notes}</p>
		</div>
	{/if}

	<div class="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
				<tr>
					<th class="px-4 py-3 font-semibold">Service</th>
					<th class="px-4 py-3 font-semibold">Material</th>
					<th class="px-4 py-3 font-semibold">Dimensions</th>
					<th class="px-4 py-3 font-semibold">Qty</th>
					<th class="px-4 py-3 font-semibold">Calculated</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
				{#if data.items.length === 0}
					<tr>
						<td colspan="5" class="px-4 py-6 text-center text-slate-500">No line items attached.</td>
					</tr>
				{:else}
					{#each data.items as item}
						<tr>
							<td class="px-4 py-3 font-medium">{item.serviceName ?? '—'}</td>
							<td class="px-4 py-3">{item.materialName ?? '—'}</td>
							<td class="px-4 py-3">
								{item.width} × {item.height} {item.dimensionUnit} ({item.thicknessMm}mm)
							</td>
							<td class="px-4 py-3">{item.quantity}</td>
							<td class="px-4 py-3 font-semibold">{formatPaise(item.calculatedPaise)}</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
