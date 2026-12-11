<script lang="ts">
	import { enhance } from '$app/forms';
	import { formatPaise } from '$lib/shared/formatters/currency';
	import { adminHref } from '$lib/shared/constants/routing';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head>
	<title>{data.customer.name} | Customers | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<a
				href={adminHref('/customers', data.isAdminSubdomain)}
				class="text-xs text-slate-500 hover:underline"
			>
				&larr; Back to Customers
			</a>
			<h1 class="mt-1 text-2xl font-bold">{data.customer.name}</h1>
			<p class="text-xs text-slate-500">
				Outstanding Balance:
				<strong class="text-amber-600">{formatPaise(data.outstandingPaise)}</strong>
			</p>
		</div>

		<form method="POST" action="?/toggleArchive" use:enhance>
			<input type="hidden" name="archive" value={data.customer.archivedAt ? '0' : '1'} />
			<button
				type="submit"
				class="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700"
			>
				{data.customer.archivedAt ? 'Restore Customer' : 'Archive Customer'}
			</button>
		</form>
	</div>

	{#if form?.error}
		<div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
			{form.error}
		</div>
	{/if}

	<div class="grid gap-6 lg:grid-cols-2">
		<!-- Edit Details -->
		<form
			method="POST"
			action="?/update"
			use:enhance
			class="space-y-3 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
		>
			<h2 class="text-sm font-semibold">Contact Details</h2>
			<label class="block text-xs">
				Name
				<input name="name" value={data.customer.name} required class="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
			</label>
			<label class="block text-xs">
				Phone
				<input name="phone" value={data.customer.phone ?? ''} class="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
			</label>
			<label class="block text-xs">
				Email
				<input name="email" type="email" value={data.customer.email ?? ''} class="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
			</label>
			<label class="block text-xs">
				Notes
				<textarea name="notes" rows="2" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800">{data.customer.notes ?? ''}</textarea>
			</label>
			<button type="submit" class="rounded-md bg-wood-primary px-4 py-2 text-xs font-semibold text-white">
				Update Customer
			</button>
		</form>

		<!-- Addresses -->
		<div class="space-y-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
			<h2 class="text-sm font-semibold">Addresses</h2>
			{#if data.addresses.length === 0}
				<p class="text-xs text-slate-500">No addresses saved.</p>
			{:else}
				<div class="space-y-2">
					{#each data.addresses as addr}
						<div class="rounded border border-slate-100 p-3 text-xs dark:border-slate-800">
							<span class="font-semibold uppercase">{addr.type}</span>
							<p>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
							<p>{addr.city}, {addr.state} — {addr.postalCode}</p>
						</div>
					{/each}
				</div>
			{/if}

			<form method="POST" action="?/addAddress" use:enhance class="grid gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800 sm:grid-cols-2">
				<select name="type" class="rounded border border-slate-300 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800">
					<option value="billing">Billing Address</option>
					<option value="delivery">Delivery Address</option>
				</select>
				<input name="line1" placeholder="Address line 1 *" required class="rounded border border-slate-300 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800" />
				<input name="city" placeholder="City *" required class="rounded border border-slate-300 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800" />
				<input name="state" placeholder="State *" required class="rounded border border-slate-300 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800" />
				<input name="postalCode" placeholder="Postal code *" required class="rounded border border-slate-300 px-2 py-1.5 dark:border-slate-700 dark:bg-slate-800" />
				<button type="submit" class="rounded bg-wood-primary px-3 py-1.5 font-semibold text-white">
					Add Address
				</button>
			</form>
		</div>
	</div>

	<!-- History Tabs Summary -->
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<div class="rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
			<p class="text-slate-500">Enquiries</p>
			<p class="mt-1 text-xl font-bold">{data.enquiries.length}</p>
		</div>
		<div class="rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
			<p class="text-slate-500">Quotations</p>
			<p class="mt-1 text-xl font-bold">{data.quotations.length}</p>
		</div>
		<div class="rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
			<p class="text-slate-500">Projects</p>
			<p class="mt-1 text-xl font-bold">{data.projects.length}</p>
		</div>
		<div class="rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
			<p class="text-slate-500">Invoices / Payments</p>
			<p class="mt-1 text-xl font-bold">{data.invoices.length} / {data.payments.length}</p>
		</div>
	</div>
</div>
