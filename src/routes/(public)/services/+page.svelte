<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { WOODPECKER_SERVICES } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { ArrowRight, Check } from '@lucide/svelte';
</script>

<SeoHead
	title="CNC Carving, Jali Cutting & Door Carving Services | Woodpecker"
	description="Explore Woodpecker CNC & Interior Works services in Hyderabad: 2D/3D CNC carving, jali cutting, and custom wooden door carving."
/>

<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-medium text-wood-primary sm:text-4xl">CNC and interior services</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-secondary">
			From main doors to architectural jali partitions, every piece is machined to your dimensions at
			our Nagole workshop.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each WOODPECKER_SERVICES as service}
				<article class="flex flex-col justify-between rounded-xl border border-wood-ink/8 bg-wood-bg p-6">
					<div>
						<h2 class="text-xl font-medium text-wood-primary">{service.name}</h2>
						<p class="mt-3 text-sm leading-relaxed text-wood-secondary">
							{service.shortDescription}
						</p>
						<ul class="mt-4 space-y-2 text-xs text-wood-ink">
							{#each service.highlights as h}
								<li class="flex items-start gap-2">
									<Check class="mt-0.5 h-3.5 w-3.5 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
									{h}
								</li>
							{/each}
						</ul>
					</div>
					<div class="mt-6 flex items-center justify-between border-t border-wood-ink/8 pt-4">
						<span class="font-mono text-xs text-wood-muted tabular-nums">
							From {formatPaiseCompact(service.baseRatePaise)}
							{service.pricingMode === 'per_sqft' ? '/sq.ft' : '/pc'}
						</span>
						<a
							href="/services/{service.slug}"
							class="inline-flex items-center gap-1 text-sm font-medium text-wood-primary hover:text-wood-accent-ink"
						>
							Details <ArrowRight class="h-4 w-4" strokeWidth={1.5} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
