<script lang="ts">
	import { page } from '$app/stores';
	import { Menu, X } from '@lucide/svelte';

	let mobileOpen = $state(false);

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/services', label: 'Services' },
		{ href: '/materials', label: 'Materials' },
		{ href: '/portfolio', label: 'Portfolio' },
		{ href: '/contact', label: 'Contact' }
	];

	function isActive(href: string, pathname: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<header class="sticky top-0 z-50 border-b border-wood-primary/10 bg-white/90 backdrop-blur-md">
	<div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
		<a href="/" class="flex items-center gap-3 focus:outline-none" aria-label="Woodpecker Home">
			<img src="/assets/logo.svg" alt="Woodpecker CNC & Interior Works" class="h-9 w-auto" />
		</a>

		<nav class="hidden items-center gap-7 md:flex" aria-label="Primary">
			{#each navLinks as link}
				<a
					href={link.href}
					class="text-sm font-medium transition-colors {isActive(link.href, $page.url.pathname)
						? 'text-wood-primary underline decoration-wood-accent decoration-2 underline-offset-8'
						: 'text-wood-ink/80 hover:text-wood-primary'}"
				>
					{link.label}
				</a>
			{/each}
			<a
				href="/get-quote"
				class="rounded-md bg-wood-accent px-4 py-2 text-sm font-semibold text-wood-primary shadow-sm transition hover:bg-wood-accent/90"
			>
				Get Quote
			</a>
		</nav>

		<button
			type="button"
			class="inline-flex items-center justify-center rounded-md p-2 text-wood-primary md:hidden hover:bg-wood-bg"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-expanded={mobileOpen}
			aria-label="Toggle navigation menu"
		>
			{#if mobileOpen}
				<X class="h-6 w-6" />
			{:else}
				<Menu class="h-6 w-6" />
			{/if}
		</button>
	</div>

	{#if mobileOpen}
		<nav class="border-t border-wood-primary/10 bg-white px-4 py-4 md:hidden" aria-label="Mobile">
			<div class="flex flex-col gap-3">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={() => (mobileOpen = false)}
						class="rounded-md px-3 py-2 text-sm font-medium {isActive(
							link.href,
							$page.url.pathname
						)
							? 'bg-wood-bg text-wood-primary font-semibold'
							: 'text-wood-ink hover:bg-wood-bg'}"
					>
						{link.label}
					</a>
				{/each}
				<a
					href="/get-quote"
					onclick={() => (mobileOpen = false)}
					class="mt-1 rounded-md bg-wood-accent px-4 py-2.5 text-center text-sm font-semibold text-wood-primary"
				>
					Get Quote
				</a>
			</div>
		</nav>
	{/if}
</header>
