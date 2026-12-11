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
				class="text-xs text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]"
			>
				&larr; Customers
			</a>
			<h1 class="mt-1 text-2xl font-medium">{data.customer.name}</h1>
			<p class="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
				Outstanding balance:
				<span class="font-mono font-medium text-wood-accent-ink tabular-nums dark:text-wood-accent">
					{formatPaise(data.outstandingPaise)}
				</span>
			</p>
		</div>

		<form method="POST" action="?/toggleArchive" use:enhance>
			<input type="hidden" name="archive" value={data.customer.archivedAt ? '0' : '1'} />
			<button
				type="submit"
				class="h-8 rounded-lg border border-[#171717]/10 bg-white px-3 text-xs font-medium hover:bg-[#f4f4f5] dark:border-white/10 dark:bg-[#19191b] dark:hover:bg-[#232325]"
			>
				{data.customer.archivedAt ? 'Restore customer' : 'Archive customer'}
			</button>
		</form>
	</div>

	{#if form?.error}
		<div class="rounded-lg border border-red-600/20 bg-red-50 px-4 py-3 text-xs text-red-700">
			{form.error}
		</div>
	{/if}

	<div class="grid gap-6 lg:grid-cols-2">
		<form
			method="POST"
			action="?/update"
			use:enhance
			class="space-y-3 rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]"
		>
			<h2 class="text-sm font-medium">Contact details</h2>
			<label class="block text-xs text-[#525252] dark:text-[#a1a1a6]">
				Name
				<input
					name="name"
					value={data.customer.name}
					required
					class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
				/>
			</label>
			<label class="block text-xs text-[#525252] dark:text-[#a1a1a6]">
				Phone
				<input
					name="phone"
					value={data.customer.phone ?? ''}
					class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] tabular-nums dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
				/>
			</label>
			<label class="block text-xs text-[#525252] dark:text-[#a1a1a6]">
				Email
				<input
					name="email"
					type="email"
					value={data.customer.email ?? ''}
					class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
				/>
			</label>
			<label class="block text-xs text-[#525252] dark:text-[#a1a1a6]">
				Notes
				<textarea
					name="notes"
					rows="2"
					class="mt-1 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] p-2.5 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
				>{data.customer.notes ?? ''}</textarea>
			</label>
			<button
				type="submit"
				class="h-9 rounded-lg bg-[#171717] px-4 text-xs font-medium text-white dark:bg-[#ededed] dark:text-[#141415]"
			>
				Update customer
			</button>
		</form>

		<div class="space-y-4 rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]">
			<h2 class="text-sm font-medium">Addresses</h2>
			{#if data.addresses.length === 0}
				<p class="text-xs text-[#737373] dark:text-[#85858b]">No addresses saved.</p>
			{:else}
				<div class="space-y-2">
					{#each data.addresses as addr}
						<div class="rounded-lg border border-[#171717]/8 p-3 text-xs dark:border-white/8">
							<span class="font-medium capitalize">{addr.type}</span>
							<p class="mt-0.5 text-[#525252] dark:text-[#a1a1a6]">
								{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}
							</p>
							<p class="text-[#737373] dark:text-[#85858b]">
								{addr.city}, {addr.state} — {addr.postalCode}
							</p>
						</div>
					{/each}
				</div>
			{/if}

			<form
				method="POST"
				action="?/addAddress"
				use:enhance
				class="grid gap-2 border-t border-[#171717]/8 pt-3 text-xs dark:border-white/8 sm:grid-cols-2"
			>
				<select
					name="type"
					class="h-9 rounded-lg border border-[#171717]/10 bg-[#fafafa] px-2.5 dark:border-white/10 dark:bg-[#232325]"
				>
					<option value="billing">Billing address</option>
					<option value="delivery">Delivery address</option>
				</select>
				<input
					name="line1"
					placeholder="Address line 1"
					required
					class="h-9 rounded-lg border border-[#171717]/10 bg-[#fafafa] px-2.5 dark:border-white/10 dark:bg-[#232325]"
				/>
				<input
					name="city"
					placeholder="City"
					required
					class="h-9 rounded-lg border border-[#171717]/10 bg-[#fafafa] px-2.5 dark:border-white/10 dark:bg-[#232325]"
				/>
				<input
					name="state"
					placeholder="State"
					required
					class="h-9 rounded-lg border border-[#171717]/10 bg-[#fafafa] px-2.5 dark:border-white/10 dark:bg-[#232325]"
				/>
				<input
					name="postalCode"
					placeholder="Postal code"
					required
					class="h-9 rounded-lg border border-[#171717]/10 bg-[#fafafa] px-2.5 tabular-nums dark:border-white/10 dark:bg-[#232325]"
				/>
				<button
					type="submit"
					class="h-9 rounded-lg bg-[#171717] px-3 font-medium text-white dark:bg-[#ededed] dark:text-[#141415]"
				>
					Add address
				</button>
			</form>
		</div>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<div class="rounded-xl border border-[#171717]/8 bg-white p-4 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-[#737373] dark:text-[#85858b]">Enquiries</p>
			<p class="mt-1 text-xl font-medium tabular-nums">{data.enquiries.length}</p>
		</div>
		<div class="rounded-xl border border-[#171717]/8 bg-white p-4 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-[#737373] dark:text-[#85858b]">Quotations</p>
			<p class="mt-1 text-xl font-medium tabular-nums">{data.quotations.length}</p>
		</div>
		<div class="rounded-xl border border-[#171717]/8 bg-white p-4 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-[#737373] dark:text-[#85858b]">Projects</p>
			<p class="mt-1 text-xl font-medium tabular-nums">{data.projects.length}</p>
		</div>
		<div class="rounded-xl border border-[#171717]/8 bg-white p-4 text-xs dark:border-white/8 dark:bg-[#19191b]">
			<p class="text-[#737373] dark:text-[#85858b]">Invoices / Payments</p>
			<p class="mt-1 text-xl font-medium tabular-nums">
				{data.invoices.length} / {data.payments.length}
			</p>
		</div>
	</div>
</div>
