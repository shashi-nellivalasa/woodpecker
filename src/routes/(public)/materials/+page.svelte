<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { WOODPECKER_MATERIALS } from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
</script>

<SeoHead
	title="Supported Materials: Teak, MDF, WPC, Acrylic, ACP & Plywood | Woodpecker"
	description="Compare Teak, MDF, WPC, Acrylic, ACP, and Plywood for CNC carving and jali cutting at Woodpecker CNC & Interior Works, Hyderabad."
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h1 class="text-3xl font-bold text-wood-primary sm:text-4xl">Materials We Machine</h1>
		<p class="mt-3 max-w-2xl text-base text-wood-muted">
			Choose the right substrate for your indoor or outdoor CNC project. Bring your own material or
			source directly through our workshop.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each WOODPECKER_MATERIALS as mat}
				<article class="flex flex-col justify-between rounded-xl border border-wood-primary/10 bg-wood-bg p-6 shadow-sm">
					<div>
						<div class="flex items-center justify-between">
							<h2 class="text-xl font-semibold text-wood-primary">{mat.name}</h2>
							<span class="rounded bg-white px-2.5 py-1 text-xs font-semibold text-wood-primary ring-1 ring-wood-primary/10">
								{formatPaiseCompact(mat.defaultRatePerSqftPaise)} / sq.ft
							</span>
						</div>
						<p class="mt-3 text-sm text-wood-muted">{mat.description}</p>
						<h3 class="mt-4 text-xs font-semibold uppercase tracking-wider text-wood-primary">
							Best For
						</h3>
						<ul class="mt-2 space-y-1 text-xs text-wood-ink">
							{#each mat.applications as app}
								<li>• {app}</li>
							{/each}
						</ul>
					</div>
					<a
						href="/get-quote?material={mat.id}"
						class="mt-6 inline-block text-sm font-semibold text-wood-primary hover:text-wood-accent"
					>
						Estimate with {mat.name} &rarr;
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>
