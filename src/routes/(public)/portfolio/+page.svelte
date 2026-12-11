<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<SeoHead
	title="Portfolio — CNC Carvings, Doors & Jali Projects | Woodpecker"
	description="Browse completed CNC door carvings, jali partitions, and custom interior woodwork by Woodpecker CNC & Interior Works, Hyderabad."
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-bold text-wood-primary sm:text-4xl">Our Portfolio</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-muted">
			Real CNC carving, jali cutting, and custom door projects crafted at our Hyderabad workshop.
		</p>

		{#if data.projects.length > 0}
			<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.projects as item}
					<a
						href="/portfolio/{item.slug}"
						class="group overflow-hidden rounded-xl border border-wood-primary/10 bg-wood-bg shadow-sm transition hover:shadow-md"
					>
						<div class="aspect-4/3 bg-wood-primary/10">
							{#if item.coverR2Key}
								<img
									src="/api/public/media/{encodeURIComponent(item.coverR2Key)}"
									alt={item.title}
									loading="lazy"
									class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
								/>
							{/if}
						</div>
						<div class="p-5">
							<h2 class="text-lg font-semibold text-wood-primary">{item.title}</h2>
							{#if item.description}
								<p class="mt-1.5 line-clamp-2 text-sm text-wood-muted">{item.description}</p>
							{/if}
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="mt-10 rounded-xl border border-dashed border-wood-primary/20 bg-wood-bg p-10 text-center">
				<h2 class="text-lg font-semibold text-wood-primary">Portfolio Gallery Coming Soon</h2>
				<p class="mt-2 text-sm text-wood-muted">
					Published projects added via the Woodpecker Portfolio CMS will appear here automatically.
				</p>
				<a
					href="/get-quote"
					class="mt-5 inline-block rounded-md bg-wood-accent px-5 py-2.5 text-sm font-semibold text-wood-primary"
				>
					Request a Custom Quote
				</a>
			</div>
		{/if}
	</div>
</section>
