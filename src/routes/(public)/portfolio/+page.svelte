<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<SeoHead
	title="Portfolio — CNC Carvings, Doors & Jali Projects | Woodpecker"
	description="Browse completed CNC door carvings, jali partitions, and custom interior woodwork by Woodpecker CNC & Interior Works, Hyderabad."
/>

<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-medium text-wood-primary sm:text-4xl">Portfolio</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-secondary">
			Completed CNC carving, jali cutting, and custom door projects from our Hyderabad workshop.
		</p>

		{#if data.projects.length > 0}
			<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.projects as item}
					<a
						href="/portfolio/{item.slug}"
						class="group overflow-hidden rounded-xl border border-wood-ink/8 bg-wood-bg"
					>
						<div class="aspect-4/3 bg-wood-raised">
							{#if item.coverR2Key}
								<img
									src="/api/public/media/{encodeURIComponent(item.coverR2Key)}"
									alt={item.title}
									loading="lazy"
									class="h-full w-full object-cover"
								/>
							{/if}
						</div>
						<div class="p-5">
							<h2 class="text-base font-medium text-wood-primary group-hover:text-wood-accent-ink">
								{item.title}
							</h2>
							{#if item.description}
								<p class="mt-1.5 line-clamp-2 text-sm text-wood-secondary">{item.description}</p>
							{/if}
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="mt-10 rounded-xl border border-wood-ink/10 bg-wood-bg p-10">
				<h2 class="text-lg font-medium text-wood-primary">Portfolio gallery</h2>
				<p class="mt-2 text-sm text-wood-secondary">
					Published projects added via the workshop CMS will appear here automatically.
				</p>
				<a
					href="/get-quote"
					class="mt-5 inline-flex h-10 items-center rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card"
				>
					Request a custom quote
				</a>
			</div>
		{/if}
	</div>
</section>
