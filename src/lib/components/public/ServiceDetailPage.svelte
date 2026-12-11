<script lang="ts">
	import SeoHead from './SeoHead.svelte';
	import type { PublicServiceInfo } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { Calculator, CheckCircle2 } from '@lucide/svelte';

	interface Props {
		service: PublicServiceInfo;
		seoTitle: string;
		seoDescription: string;
		overview: string;
	}

	let { service, seoTitle, seoDescription, overview }: Props = $props();
</script>

<SeoHead title={seoTitle} description={seoDescription} />

<section class="bg-white px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-4xl">
		<a href="/services" class="text-xs font-semibold uppercase tracking-wider text-wood-accent">
			&larr; All Services
		</a>
		<h1 class="mt-3 text-3xl font-bold text-wood-primary sm:text-4xl">{service.name}</h1>
		<p class="mt-4 text-base leading-relaxed text-wood-muted">{overview}</p>

		<div class="mt-8 rounded-xl bg-wood-bg p-6 ring-1 ring-wood-primary/10">
			<h2 class="text-lg font-semibold text-wood-primary">What’s Included</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-ink">
				{#each service.highlights as item}
					<li class="flex items-start gap-2">
						<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
						{item}
					</li>
				{/each}
			</ul>
			<div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-wood-primary/10 pt-5">
				<div>
					<p class="text-xs text-wood-muted">Indicative Base Rate</p>
					<p class="text-lg font-bold text-wood-primary">
						{formatPaiseCompact(service.baseRatePaise)}
						<span class="text-xs font-normal text-wood-muted">
							{service.pricingMode === 'per_sqft' ? 'per sq.ft' : 'per piece'}
						</span>
					</p>
				</div>
				<a
					href="/get-quote?service={service.id}"
					class="inline-flex items-center gap-2 rounded-md bg-wood-accent px-5 py-2.5 text-sm font-semibold text-wood-primary hover:bg-wood-accent/90"
				>
					<Calculator class="h-4 w-4" />
					Estimate {service.name}
				</a>
			</div>
		</div>
	</div>
</section>
