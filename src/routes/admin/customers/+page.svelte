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
			<h1 class="text-2xl font-bold">Customers</h1>
			<p class="text-xs text-slate-500">Manage customer contacts, addresses, and history.</p>
		</div>
		<button
			type="button"
			onclick={() => (showCreate = !showCreate)}
			class="inline-flex items-center gap-1.5 rounded-md bg-wood-primary px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
		>
			<Plus class="h-4 w-4" />
			Add Customer
		</button>
	</div>

	{#if form?.error}
		<div class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
			{form.error}
		</div>
	{/if}
	{#if form?.created}
		<div class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
			Customer added successfully.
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
			class="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
		>
			<h2 class="mb-4 text-sm font-semibold">New Customer</h2>
			<div class="grid gap-4 sm:grid-cols-2">
				<label class="block text-xs font-medium">
					Name *
					<input name="name" required class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
				</label>
				<label class="block text-xs font-medium">
					Phone
					<input name="phone" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
				</label>
				<label class="block text-xs font-medium">
					Email
					<input name="email" type="email" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
				</label>
				<label class="block text-xs font-medium">
					Notes
					<input name="notes" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
				</label>
			</div>
			<div class="mt-4 flex gap-2">
				<button type="submit" class="rounded-md bg-wood-primary px-4 py-2 text-xs font-semibold text-white">
					Save Customer
				</button>
				<button type="button" onclick={() => (showCreate = false)} class="rounded-md border px-4 py-2 text-xs">
					Cancel
				</button>
			</div>
		</form>
	{/if}

	<!-- Search & Filter -->
	<form method="GET" class="flex flex-wrap items-center gap-3">
		<div class="relative flex-1 min-w-[200px]">
			<Search class="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
			<input
				type="search"
				name="q"
				value={data.q}
				placeholder="Search by name, phone, or email..."
				class="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs dark:border-slate-700 dark:bg-slate-900"
			/>
		</div>
		<select
			name="status"
			class="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
		>
			<option value="active" selected={!data.archived}>Active</option>
			<option value="archived" selected={data.archived}>Archived</option>
		</select>
		<button type="submit" class="rounded-md border border-slate-200 bg-white px-4 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-900">
			Filter
		</button>
	</form>

	<!-- Table -->
	<div class="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
		<table class="w-full text-left text-xs">
			<thead class="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
				<tr>
					<th class="px-4 py-3 font-semibold">Name</th>
					<th class="px-4 py-3 font-semibold">Phone</th>
					<th class="px-4 py-3 font-semibold">Email</th>
					<th class="px-4 py-3 font-semibold">Created</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-slate-100 dark:divide-slate-800">
				{#if data.customers.length === 0}
					<tr>
						<td colspan="4" class="px-4 py-8 text-center text-slate-500">
							No customers found.
						</td>
					</tr>
				{:else}
					{#each data.customers as c}
						<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
							<td class="px-4 py-3 font-medium">
								<a
									href={adminHref(`/customers/${c.id}`, data.isAdminSubdomain)}
									class="text-wood-primary hover:underline dark:text-wood-accent"
								>
									{c.name}
								</a>
							</td>
							<td class="px-4 py-3">{c.phone ?? '—'}</td>
							<td class="px-4 py-3">{c.email ?? '—'}</td>
							<td class="px-4 py-3 text-slate-500">{c.createdAt.slice(0, 10)}</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>
</div>
