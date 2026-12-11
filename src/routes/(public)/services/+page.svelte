<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { WOODPECKER_SERVICES } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { ArrowRight } from '@lucide/svelte';
</script>

<SeoHead
	title="CNC Carving, Jali Cutting & Door Carving Services | Woodpecker"
	description="Explore Woodpecker CNC & Interior Works services in Hyderabad: 2D/3D CNC carving, jali cutting, and custom wooden door carving."
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-bold text-wood-primary sm:text-4xl">Our CNC &amp; Interior Services</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-muted">
			From intricate main doors to architectural jali partitions, every piece is machined to your
			dimensions at our Nagole workshop.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each WOODPECKER_SERVICES as service}
				<article class="flex flex-col justify-between rounded-xl border border-wood-primary/10 bg-wood-bg p-6 shadow-sm">
					<div>
						<h2 class="text-xl font-semibold text-wood-primary">{service.name}</h2>
						<p class="mt-3 text-sm leading-relaxed text-wood-muted">{service.shortDescription}</p>
						<ul class="mt-4 space-y-1.5 text-xs text-wood-ink">
							{#each service.highlights as h}
								<li>• {h}</li>
							{/each}
						</ul>
					</div>
					<div class="mt-6 flex items-center justify-between border-t border-wood-primary/10 pt-4">
						<span class="text-xs font-semibold text-wood-primary">
							From {formatPaiseCompact(service.baseRatePaise)}
							{service.pricingMode === 'per_sqft' ? '/sq.ft' : '/pc'}
						</span>
						<a
							href="/services/{service.slug}"
							class="inline-flex items-center gap-1 text-sm font-semibold text-wood-primary hover:text-wood-accent"
						>
							Details <ArrowRight class="h-4 w-4" />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
