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
		<div class="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
			<!-- Desktop Sidebar -->
			<aside class="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
				<div class="flex h-14 items-center gap-2 border-b border-slate-200 px-4 dark:border-slate-800">
					<img src="/assets/logo.svg" alt="Woodpecker" class="h-7 w-auto" />
					<span class="text-xs font-bold uppercase tracking-wider text-slate-500">Admin</span>
				</div>

				<nav class="flex-1 space-y-1 p-3" aria-label="Admin navigation">
					{#each navItems as item}
						{@const active = $page.url.pathname.startsWith(item.match)}
						{@const Icon = item.icon}
						<a
							href={item.href}
							class="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition {active
								? 'bg-wood-primary text-white'
								: 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
						>
							<span class="flex items-center gap-2.5">
								<Icon class="h-4 w-4" />
								{item.label}
							</span>
							{#if item.badge && item.badge > 0}
								<span class="rounded-full bg-wood-accent px-2 py-0.5 text-[11px] font-bold text-wood-primary">
									{item.badge}
								</span>
							{/if}
						</a>
					{/each}
				</nav>

				<div class="border-t border-slate-200 p-3 dark:border-slate-800">
					<form method="POST" action={adminHref('/logout', data.isAdminSubdomain)}>
						<button
							type="submit"
							class="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
						>
							<LogOut class="h-4 w-4" />
							Sign Out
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
					<aside class="relative z-10 flex w-64 flex-col bg-white p-4 dark:bg-slate-900">
						<div class="mb-4 flex items-center justify-between">
							<img src="/assets/logo.svg" alt="Woodpecker" class="h-7 w-auto" />
							<button type="button" onclick={() => (mobileMenuOpen = false)} aria-label="Close menu">
								<X class="h-5 w-5" />
							</button>
						</div>
						<nav class="space-y-1">
							{#each navItems as item}
								{@const Icon = item.icon}
								<a
									href={item.href}
									onclick={() => (mobileMenuOpen = false)}
									class="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
								>
									<span class="flex items-center gap-2.5">
										<Icon class="h-4 w-4" />
										{item.label}
									</span>
									{#if item.badge && item.badge > 0}
										<span class="rounded-full bg-wood-accent px-2 py-0.5 text-[11px] font-bold text-wood-primary">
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
				<header class="flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
					<div class="flex items-center gap-3">
						<button
							type="button"
							class="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300"
							onclick={() => (mobileMenuOpen = true)}
							aria-label="Open menu"
						>
							<Menu class="h-5 w-5" />
						</button>

						<form onsubmit={handleQuickSearch} class="hidden sm:block">
							<div class="relative">
								<Search class="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-slate-400" />
								<input
									type="search"
									bind:value={searchQuery}
									placeholder="Search customers..."
									class="w-60 rounded-md border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs focus:border-wood-primary focus:outline-none dark:border-slate-700 dark:bg-slate-800"
								/>
							</div>
						</form>
					</div>

					<div class="flex items-center gap-3">
						<a
							href={adminHref('/enquiries', data.isAdminSubdomain)}
							class="relative rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
							aria-label="Notifications"
						>
							<Bell class="h-4 w-4" />
							{#if totalAlerts > 0}
								<span class="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
							{/if}
						</a>

						<button
							type="button"
							onclick={toggleTheme}
							class="rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
							aria-label="Toggle theme"
						>
							{#if darkMode}
								<Sun class="h-4 w-4" />
							{:else}
								<Moon class="h-4 w-4" />
							{/if}
						</button>

						<div class="hidden text-right sm:block">
							<p class="text-xs font-semibold">{data.user.name}</p>
							<p class="text-[11px] text-slate-500">{data.user.roles.join(', ') || 'Staff'}</p>
						</div>
					</div>
				</header>

				<main class="flex-1 p-4 sm:p-6">
					{@render children()}
				</main>
			</div>
		</div>
	</div>
{/if}
