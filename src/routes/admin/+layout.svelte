<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { adminHref } from '$lib/shared/constants/routing';
	import {
		Bell,
		Inbox,
		LayoutDashboard,
		LogOut,
		Menu,
		Moon,
		Search,
		Sun,
		Users,
		X
	} from '@lucide/svelte';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: any } = $props();

	let mobileMenuOpen = $state(false);
	let darkMode = $state(false);
	let searchQuery = $state('');

	$effect(() => {
		darkMode = data.theme === 'dark';
	});

	function toggleTheme() {
		darkMode = !darkMode;
		document.cookie = `wp_theme=${darkMode ? 'dark' : 'light'}; path=/; max-age=31536000; SameSite=Lax`;
	}

	function handleQuickSearch(e: Event) {
		e.preventDefault();
		const q = searchQuery.trim();
		if (!q) return;
		goto(`${adminHref('/customers', data.isAdminSubdomain)}?q=${encodeURIComponent(q)}`);
	}

	const isLoginPage = $derived($page.url.pathname === '/admin/login');

	const navItems = $derived([
		{
			label: 'Dashboard',
			href: adminHref('/dashboard', data.isAdminSubdomain),
			match: '/admin/dashboard',
			icon: LayoutDashboard
		},
		{
			label: 'Customers',
			href: adminHref('/customers', data.isAdminSubdomain),
			match: '/admin/customers',
			icon: Users
		},
		{
			label: 'Enquiries',
			href: adminHref('/enquiries', data.isAdminSubdomain),
			match: '/admin/enquiries',
			icon: Inbox,
			badge: data.notifications.newEnquiriesCount
		}
	]);

	const totalAlerts = $derived(
		data.notifications.newEnquiriesCount + data.notifications.lowStockCount
	);
</script>

{#if isLoginPage || !data.user}
	{@render children()}
{:else}
	<div class:dark={darkMode} class="min-h-screen">
		<div class="flex min-h-screen bg-[#fafafa] text-[#171717] dark:bg-[#141415] dark:text-[#ededed]">
			<!-- Desktop Sidebar -->
			<aside class="hidden w-60 shrink-0 flex-col border-r border-[#171717]/8 bg-white dark:border-white/8 dark:bg-[#0f0f10] lg:flex">
				<div class="flex h-14 items-center justify-between border-b border-[#171717]/8 px-4 dark:border-white/8">
					<img src="/assets/logo.svg" alt="Woodpecker" class="h-7 w-auto dark:invert" />
					<span class="font-mono text-[11px] text-[#737373] dark:text-[#85858b]">Admin</span>
				</div>

				<nav class="flex-1 space-y-1 p-3" aria-label="Admin navigation">
					{#each navItems as item}
						{@const active = $page.url.pathname.startsWith(item.match)}
						{@const Icon = item.icon}
						<a
							href={item.href}
							class="flex h-9 items-center justify-between rounded-lg px-3 text-sm font-medium {active
								? 'bg-[#f4f4f5] text-[#171717] dark:bg-[#232325] dark:text-[#ededed]'
								: 'text-[#525252] hover:bg-[#f4f4f5]/60 hover:text-[#171717] dark:text-[#a1a1a6] dark:hover:bg-[#19191b] dark:hover:text-[#ededed]'}"
						>
							<span class="flex items-center gap-2.5">
								<span class="flex w-4 items-center justify-center">
									<Icon class="h-4 w-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
								</span>
								{item.label}
							</span>
							{#if item.badge && item.badge > 0}
								<span class="font-mono text-xs text-wood-accent-ink tabular-nums dark:text-wood-accent">
									{item.badge}
								</span>
							{/if}
						</a>
					{/each}
				</nav>

				<div class="border-t border-[#171717]/8 p-3 dark:border-white/8">
					<form method="POST" action={adminHref('/logout', data.isAdminSubdomain)}>
						<button
							type="submit"
							class="flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-[#525252] hover:bg-[#f4f4f5] hover:text-[#171717] dark:text-[#a1a1a6] dark:hover:bg-[#19191b] dark:hover:text-[#ededed]"
						>
							<span class="flex w-4 items-center justify-center">
								<LogOut class="h-4 w-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
							</span>
							Sign out
						</button>
					</form>
				</div>
			</aside>

			<!-- Mobile Sidebar Drawer -->
			{#if mobileMenuOpen}
				<div class="fixed inset-0 z-50 flex lg:hidden">
					<button
						type="button"
						class="fixed inset-0 bg-black/40"
						onclick={() => (mobileMenuOpen = false)}
						aria-label="Close navigation"
					></button>
					<aside class="relative z-10 flex w-64 flex-col border-r border-[#171717]/8 bg-white p-4 dark:border-white/8 dark:bg-[#0f0f10]">
						<div class="mb-4 flex items-center justify-between">
							<img src="/assets/logo.svg" alt="Woodpecker" class="h-7 w-auto dark:invert" />
							<button
								type="button"
								class="rounded-lg p-1.5 hover:bg-[#f4f4f5] dark:hover:bg-[#232325]"
								onclick={() => (mobileMenuOpen = false)}
								aria-label="Close menu"
							>
								<X class="h-4 w-4" strokeWidth={1.5} />
							</button>
						</div>
						<nav class="space-y-1">
							{#each navItems as item}
								{@const Icon = item.icon}
								<a
									href={item.href}
									onclick={() => (mobileMenuOpen = false)}
									class="flex h-9 items-center justify-between rounded-lg px-3 text-sm font-medium text-[#525252] hover:bg-[#f4f4f5] dark:text-[#a1a1a6] dark:hover:bg-[#19191b]"
								>
									<span class="flex items-center gap-2.5">
										<Icon class="h-4 w-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
										{item.label}
									</span>
									{#if item.badge && item.badge > 0}
										<span class="font-mono text-xs text-wood-accent-ink tabular-nums dark:text-wood-accent">
											{item.badge}
										</span>
									{/if}
								</a>
							{/each}
						</nav>
					</aside>
				</div>
			{/if}

			<!-- Main Column -->
			<div class="flex min-w-0 flex-1 flex-col">
				<header class="flex h-14 items-center justify-between gap-4 border-b border-[#171717]/8 bg-white px-4 dark:border-white/8 dark:bg-[#141415] sm:px-6">
					<div class="flex items-center gap-3">
						<button
							type="button"
							class="rounded-lg p-1.5 text-[#525252] hover:bg-[#f4f4f5] lg:hidden dark:text-[#a1a1a6] dark:hover:bg-[#232325]"
							onclick={() => (mobileMenuOpen = true)}
							aria-label="Open menu"
						>
							<Menu class="h-[18px] w-[18px]" strokeWidth={1.5} />
						</button>

						<form onsubmit={handleQuickSearch} class="hidden sm:block">
							<div class="relative">
								<Search class="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
								<input
									type="search"
									bind:value={searchQuery}
									placeholder="Search"
									class="h-8 w-56 rounded-lg border border-[#171717]/10 bg-[#f4f4f5] pr-3 pl-8 text-xs text-[#171717] placeholder:text-[#737373] focus:border-[#171717]/30 focus:outline-none dark:border-white/10 dark:bg-[#19191b] dark:text-[#ededed] dark:placeholder:text-[#85858b]"
								/>
							</div>
						</form>
					</div>

					<div class="flex items-center gap-2">
						<a
							href={adminHref('/enquiries', data.isAdminSubdomain)}
							class="relative flex h-8 w-8 items-center justify-center rounded-lg text-[#525252] hover:bg-[#f4f4f5] dark:text-[#a1a1a6] dark:hover:bg-[#232325]"
							aria-label="Notifications"
						>
							<Bell class="h-4 w-4" strokeWidth={1.5} />
							{#if totalAlerts > 0}
								<span class="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-wood-accent"></span>
							{/if}
						</a>

						<button
							type="button"
							onclick={toggleTheme}
							class="flex h-8 w-8 items-center justify-center rounded-lg text-[#525252] hover:bg-[#f4f4f5] dark:text-[#a1a1a6] dark:hover:bg-[#232325]"
							aria-label="Toggle theme"
						>
							{#if darkMode}
								<Sun class="h-4 w-4" strokeWidth={1.5} />
							{:else}
								<Moon class="h-4 w-4" strokeWidth={1.5} />
							{/if}
						</button>

						<div class="hidden border-l border-[#171717]/8 pl-3 text-right sm:block dark:border-white/8">
							<p class="text-xs font-medium">{data.user.name}</p>
							<p class="text-[11px] text-[#737373] dark:text-[#85858b]">
								{data.user.roles.join(', ') || 'Staff'}
							</p>
						</div>
					</div>
				</header>

				<main class="mx-auto w-full max-w-[1440px] flex-1 p-6">
					{@render children()}
				</main>
			</div>
		</div>
	</div>
{/if}
