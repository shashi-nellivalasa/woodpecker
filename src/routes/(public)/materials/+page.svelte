<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { WOODPECKER_MATERIALS } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { ArrowRight, Check } from '@lucide/svelte';
</script>

<SeoHead
	title="Supported Materials: Teak, MDF, WPC, Acrylic, ACP & Plywood | Woodpecker"
	description="Compare Teak, MDF, WPC, Acrylic, ACP, and Plywood for CNC carving and jali cutting at Woodpecker CNC & Interior Works, Hyderabad."
/>

<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-medium text-wood-primary sm:text-4xl">Materials we machine</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-secondary">
			Choose the right substrate for your indoor or outdoor CNC project. Bring your own sheet or
			source directly through our workshop.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each WOODPECKER_MATERIALS as mat}
				<article class="flex flex-col justify-between rounded-xl border border-wood-ink/8 bg-wood-bg p-6">
					<div>
						<div class="flex items-baseline justify-between gap-2">
							<h2 class="text-lg font-medium text-wood-primary">{mat.name}</h2>
							<span class="font-mono text-xs text-wood-muted tabular-nums">
								{formatPaiseCompact(mat.defaultRatePerSqftPaise)}/sq.ft
							</span>
						</div>
						<p class="mt-3 text-sm text-wood-secondary">{mat.description}</p>
						<p class="mt-4 text-xs font-medium text-wood-muted">Applications</p>
						<ul class="mt-2 space-y-1.5 text-xs text-wood-ink">
							{#each mat.applications as app}
								<li class="flex items-center gap-2">
									<Check class="h-3.5 w-3.5 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
									{app}
								</li>
							{/each}
						</ul>
					</div>
					<a
						href="/get-quote?material={mat.id}"
						class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-wood-primary hover:text-wood-accent-ink"
					>
						Estimate with {mat.name}
						<ArrowRight class="h-4 w-4" strokeWidth={1.5} />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>
