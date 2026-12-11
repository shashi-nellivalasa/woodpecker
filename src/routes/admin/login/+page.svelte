<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>{data.needsBootstrap ? 'Initial owner setup' : 'Admin sign in'} | Woodpecker</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-12 text-[#171717]">
	<div class="w-full max-w-sm rounded-2xl border border-[#171717]/8 bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
		<div class="mb-6">
			<img src="/assets/logo.svg" alt="Woodpecker" class="h-8 w-auto" />
			<h1 class="mt-5 text-xl font-medium text-[#171717]">
				{data.needsBootstrap ? 'Create owner account' : 'Woodpecker Admin'}
			</h1>
			<p class="mt-1 text-xs text-[#737373]">
				{data.needsBootstrap
					? 'One-time setup for the primary business owner.'
					: 'Sign in to manage enquiries, customers, invoices, and stock.'}
			</p>
		</div>

		{#if form?.error}
			<div class="mb-4 rounded-lg border border-red-600/20 bg-red-50 px-3 py-2.5 text-xs text-red-700">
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
				<label class="block text-xs font-medium text-[#525252]">
					Full name
					<input
						name="name"
						type="text"
						required
						class="mt-1 h-9 w-full rounded-lg border border-[#171717]/12 bg-[#fafafa] px-3 text-sm text-[#171717] focus:border-[#171717]/40 focus:outline-none"
					/>
				</label>
			{/if}

			<label class="block text-xs font-medium text-[#525252]">
				Email address
				<input
					name="email"
					type="email"
					required
					autocomplete="email"
					class="mt-1 h-9 w-full rounded-lg border border-[#171717]/12 bg-[#fafafa] px-3 text-sm text-[#171717] focus:border-[#171717]/40 focus:outline-none"
				/>
			</label>

			<label class="block text-xs font-medium text-[#525252]">
				Password
				<input
					name="password"
					type="password"
					required
					minlength={data.needsBootstrap ? 8 : 1}
					autocomplete={data.needsBootstrap ? 'new-password' : 'current-password'}
					class="mt-1 h-9 w-full rounded-lg border border-[#171717]/12 bg-[#fafafa] px-3 text-sm text-[#171717] focus:border-[#171717]/40 focus:outline-none"
				/>
			</label>

			<button
				type="submit"
				disabled={submitting}
				class="h-10 w-full rounded-lg bg-[#171717] px-4 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
			>
				{submitting
					? 'Please wait'
					: data.needsBootstrap
						? 'Create owner account'
						: 'Sign in'}
			</button>
		</form>
	</div>
</div>
