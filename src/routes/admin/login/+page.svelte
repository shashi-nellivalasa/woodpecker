<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>{data.needsBootstrap ? 'Initial Owner Setup' : 'Admin Login'} | Woodpecker</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
	<div class="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
		<div class="mb-6 text-center">
			<img src="/assets/logo.svg" alt="Woodpecker" class="mx-auto h-9 w-auto" />
			<h1 class="mt-4 text-xl font-bold text-slate-900">
				{data.needsBootstrap ? 'Create Owner Account' : 'Woodpecker Admin'}
			</h1>
			<p class="mt-1 text-xs text-slate-500">
				{data.needsBootstrap
					? 'One-time setup for the primary business owner.'
					: 'Sign in to manage enquiries, customers, invoices, and inventory.'}
			</p>
		</div>

		{#if form?.error}
			<div class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
				{form.error}
			</div>
		{/if}

		<form
			method="POST"
			action={data.needsBootstrap ? '?/setupOwner' : '?/login'}
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
			class="space-y-4"
		>
			{#if data.needsBootstrap}
				<label class="block text-xs font-medium text-slate-700">
					Full Name
					<input
						name="name"
						type="text"
						required
						class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-wood-primary focus:outline-none"
					/>
				</label>
			{/if}

			<label class="block text-xs font-medium text-slate-700">
				Email Address
				<input
					name="email"
					type="email"
					required
					autocomplete="email"
					class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-wood-primary focus:outline-none"
				/>
			</label>

			<label class="block text-xs font-medium text-slate-700">
				Password
				<input
					name="password"
					type="password"
					required
					minlength={data.needsBootstrap ? 8 : 1}
					autocomplete={data.needsBootstrap ? 'new-password' : 'current-password'}
					class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-wood-primary focus:outline-none"
				/>
			</label>

			<button
				type="submit"
				disabled={submitting}
				class="w-full rounded-md bg-wood-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
			>
				{submitting
					? 'Please wait...'
					: data.needsBootstrap
						? 'Create Owner Account'
						: 'Sign In'}
			</button>
		</form>
	</div>
</div>
