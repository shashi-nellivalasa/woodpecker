<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<SeoHead
	title="{data.project.title} | Woodpecker Portfolio"
	description={data.project.description || `${data.project.title} by Woodpecker CNC & Interior Works.`}
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-4xl">
		<a href="/portfolio" class="text-xs font-semibold uppercase tracking-wider text-wood-accent">
			&larr; Back to Portfolio
		</a>
		<h1 class="mt-3 text-3xl font-bold text-wood-primary">{data.project.title}</h1>
		{#if data.project.description}
			<p class="mt-4 text-base leading-relaxed text-wood-muted">{data.project.description}</p>
		{/if}

		{#if data.images.length > 0}
			<div class="mt-8 grid gap-4 sm:grid-cols-2">
				{#each data.images as img}
					<img
						src="/api/public/media/{encodeURIComponent(img.r2Key)}"
						alt={img.altText || data.project.title}
						loading="lazy"
						class="w-full rounded-lg border border-wood-primary/10 object-cover"
					/>
				{/each}
			</div>
		{/if}

		<div class="mt-10 rounded-xl bg-wood-bg p-6">
			<p class="text-sm font-medium text-wood-primary">Want something similar for your space?</p>
			<a
				href="/get-quote"
				class="mt-3 inline-block rounded-md bg-wood-accent px-5 py-2.5 text-sm font-semibold text-wood-primary"
			>
				Get a Custom Quote
			</a>
		</div>
	</div>
</section>
