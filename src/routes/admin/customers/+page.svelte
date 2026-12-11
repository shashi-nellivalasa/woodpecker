<script lang="ts">
	import { enhance } from '$app/forms';
	import { adminHref } from '$lib/shared/constants/routing';
	import { Plus, Search } from '@lucide/svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let showCreate = $state(false);
</script>

<svelte:head>
	<title>Customers | Woodpecker Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-medium">Customers</h1>
			<p class="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
				Contacts, addresses, and order history
			</p>
		</div>
		<button
			type="button"
			onclick={() => (showCreate = !showCreate)}
			class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#171717] px-4 text-xs font-medium text-white hover:opacity-90 dark:bg-[#ededed] dark:text-[#141415]"
		>
			<Plus class="h-4 w-4" strokeWidth={1.5} />
			Add customer
		</button>
	</div>

	{#if form?.error}
		<div class="rounded-lg border border-red-600/20 bg-red-50 px-4 py-3 text-xs text-red-700">
			{form.error}
		</div>
	{/if}
	{#if form?.created}
		<div class="rounded-lg border border-emerald-600/20 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
			Customer added.
		</div>
	{/if}

	{#if showCreate}
		<form
			method="POST"
			action="?/create"
			use:enhance={() => {
				return async ({ update }) => {
					await update();
					showCreate = false;
				};
			}}
			class="rounded-xl border border-[#171717]/8 bg-white p-5 dark:border-white/8 dark:bg-[#19191b]"
		>
			<h2 class="mb-4 text-sm font-medium">New customer</h2>
			<div class="grid gap-4 sm:grid-cols-2">
				<label class="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
					Name
					<input
						name="name"
						required
						class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
					/>
				</label>
				<label class="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
					Phone
					<input
						name="phone"
						class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] tabular-nums dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
					/>
				</label>
				<label class="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
					Email
					<input
						name="email"
						type="email"
						class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
					/>
				</label>
				<label class="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
					Notes
					<input
						name="notes"
						class="mt-1 h-9 w-full rounded-lg border border-[#171717]/10 bg-[#fafafa] px-3 text-sm text-[#171717] dark:border-white/10 dark:bg-[#232325] dark:text-[#ededed]"
					/>
				</label>
			</div>
			<div class="mt-4 flex gap-2">
				<button
					type="submit"
					class="h-9 rounded-lg bg-[#171717] px-4 text-xs font-medium text-white dark:bg-[#ededed] dark:text-[#141415]"
				>
					Save customer
				</button>
				<button
					type="button"
					onclick={() => (showCreate = false)}
					class="h-9 rounded-lg border border-[#171717]/10 px-4 text-xs dark:border-white/10"
				>
					Cancel
				</button>
			</div>
		</form>
	{/if}

	<!-- Search & Filter -->
	<form method="GET" class="flex flex-wrap items-center gap-2">
		<div class="relative min-w-52 flex-1">
			<Search class="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
			<input
				type="search"
				name="q"
				value={data.q}
				placeholder="Search"
				class="h-9 w-full rounded-lg border border-[#171717]/10 bg-white pr-3 pl-9 text-xs dark:border-white/10 dark:bg-[#19191b]"
			/>
		</div>
		<select
			name="status"
			class="h-9 rounded-lg border border-[#171717]/10 bg-white px-3 text-xs dark:border-white/10 dark:bg-[#19191b]"
		>
			<option value="active" selected={!data.archived}>Active</option>
			<option value="archived" selected={data.archived}>Archived</option>
		</select>
		<button
			type="submit"
			class="h-9 rounded-lg border border-[#171717]/10 bg-white px-4 text-xs font-medium hover:bg-[#f4f4f5] dark:border-white/10 dark:bg-[#19191b] dark:hover:bg-[#232325]"
		>
			Filter
		</button>
	</form>

	<!-- Table -->
	<div class="overflow-x-auto rounded-xl border border-[#171717]/8 bg-white dark:border-white/8 dark:bg-[#19191b]">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-[#171717]/8 bg-[#fafafa] text-[#737373] dark:border-white/8 dark:bg-[#141415] dark:text-[#85858b]">
				<tr>
					<th class="px-4 py-3 font-medium">Name</th>
					<th class="px-4 py-3 font-medium">Phone</th>
					<th class="px-4 py-3 font-medium">Email</th>
					<th class="px-4 py-3 font-medium">Created</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-[#171717]/6 dark:divide-white/6">
				{#if data.customers.length === 0}
					<tr>
						<td colspan="4" class="px-4 py-8 text-center text-[#737373] dark:text-[#85858b]">
							No customers found.
						</td>
					</tr>
				{:else}
					{#each data.customers as c}
						<tr class="hover:bg-[#f4f4f5]/60 dark:hover:bg-[#232325]/60">
							<td class="px-4 py-3 font-medium">
								<a
									href={adminHref(`/customers/${c.id}`, data.isAdminSubdomain)}
									class="hover:underline"
								>
									{c.name}
								</a>
							</td>
							<td class="px-4 py-3 font-mono tabular-nums">{c.phone ?? '—'}</td>
							<td class="px-4 py-3">{c.email ?? '—'}</td>
							<td class="px-4 py-3 font-mono text-[#737373] tabular-nums dark:text-[#85858b]">
								{c.createdAt.slice(0, 10)}
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
