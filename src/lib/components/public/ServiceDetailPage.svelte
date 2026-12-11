<script lang="ts">
	import SeoHead from './SeoHead.svelte';
	import type { PublicServiceInfo } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { Calculator, Check } from '@lucide/svelte';

	interface Props {
		service: PublicServiceInfo;
		seoTitle: string;
		seoDescription: string;
		overview: string;
	}

	let { service, seoTitle, seoDescription, overview }: Props = $props();
</script>

<SeoHead title={seoTitle} description={seoDescription} />

<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-4xl">
		<a href="/services" class="text-sm font-medium text-wood-accent-ink hover:underline">
			&larr; All services
		</a>
		<h1 class="mt-3 text-3xl font-medium text-wood-primary sm:text-4xl">{service.name}</h1>
		<p class="mt-4 text-base leading-relaxed text-wood-secondary">{overview}</p>

		<div class="mt-8 rounded-xl border border-wood-ink/8 bg-wood-bg p-6">
			<h2 class="text-lg font-medium text-wood-primary">Included in this service</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-ink">
				{#each service.highlights as item}
					<li class="flex items-start gap-2.5">
						<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
						{item}
					</li>
				{/each}
			</ul>
			<div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-wood-ink/8 pt-5">
				<div>
					<p class="text-xs text-wood-muted">Indicative base rate</p>
					<p class="mt-0.5 text-xl font-medium text-wood-primary tabular-nums">
						{formatPaiseCompact(service.baseRatePaise)}
						<span class="text-xs font-normal text-wood-muted">
							{service.pricingMode === 'per_sqft' ? 'per sq.ft' : 'per piece'}
						</span>
					</p>
				</div>
				<a
					href="/get-quote?service={service.id}"
					class="inline-flex h-10 items-center gap-2 rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card hover:opacity-90"
				>
					<Calculator class="h-4 w-4" strokeWidth={1.5} />
					Estimate {service.name}
				</a>
			</div>
		</div>
	</div>
</section>
