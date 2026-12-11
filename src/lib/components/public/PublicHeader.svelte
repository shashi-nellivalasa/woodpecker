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

<header class="sticky top-0 z-50 border-b border-wood-ink/8 bg-wood-card/95 backdrop-blur-sm">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
		<a href="/" class="flex items-center focus:outline-none" aria-label="Woodpecker Home">
			<img src="/assets/logo.svg" alt="Woodpecker CNC & Interior Works" class="h-10 w-auto sm:h-11" />
		</a>

		<nav class="hidden items-center gap-7 md:flex" aria-label="Primary">
			{#each navLinks as link}
				<a
					href={link.href}
					class="text-sm font-medium {isActive(link.href, $page.url.pathname)
						? 'text-wood-primary'
						: 'text-wood-secondary hover:text-wood-ink'}"
				>
					{link.label}
				</a>
			{/each}
			<a
				href="/get-quote"
				class="inline-flex h-9 items-center rounded-lg bg-wood-primary px-4 text-sm font-medium text-wood-card hover:opacity-90 active:scale-[0.98]"
			>
				Get Quote
			</a>
		</nav>

		<button
			type="button"
			class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-wood-ink hover:bg-wood-raised md:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-expanded={mobileOpen}
			aria-label="Toggle navigation menu"
		>
			{#if mobileOpen}
				<X class="h-[18px] w-[18px]" strokeWidth={1.5} />
			{:else}
				<Menu class="h-[18px] w-[18px]" strokeWidth={1.5} />
			{/if}
		</button>
	</div>

	{#if mobileOpen}
		<nav class="border-t border-wood-ink/8 bg-wood-card px-4 py-4 md:hidden" aria-label="Mobile">
			<div class="flex flex-col gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={() => (mobileOpen = false)}
						class="flex h-10 items-center rounded-lg px-3 text-sm font-medium {isActive(
							link.href,
							$page.url.pathname
						)
							? 'bg-wood-raised text-wood-primary'
							: 'text-wood-secondary hover:bg-wood-raised/60'}"
					>
						{link.label}
					</a>
				{/each}
				<a
					href="/get-quote"
					onclick={() => (mobileOpen = false)}
					class="mt-2 flex h-10 items-center justify-center rounded-lg bg-wood-primary px-4 text-sm font-medium text-wood-card"
				>
					Get Quote
				</a>
			</div>
		</nav>
	{/if}
</header>
