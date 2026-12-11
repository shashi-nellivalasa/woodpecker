<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import HeroLogo from '$lib/components/public/HeroLogo.svelte';
	import {
		BUSINESS_CONTACT,
		WOODPECKER_MATERIALS,
		WOODPECKER_SERVICES
	} from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { ArrowRight, Calculator, Check, MapPin, Phone } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const localBusinessJsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: BUSINESS_CONTACT.name,
		url: 'https://woodpeckerhyd.in',
		telephone: BUSINESS_CONTACT.phone,
		email: BUSINESS_CONTACT.email,
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Nagole',
			addressLocality: 'Hyderabad',
			addressRegion: 'Telangana',
			addressCountry: 'IN'
		}
	});

	const workflowSteps = [
		{
			step: '01',
			title: 'Share dimensions and pattern',
			desc: 'Send your material, size, and design reference or configure an estimate in our calculator.'
		},
		{
			step: '02',
			title: 'Review your estimate',
			desc: 'We verify thickness, carving depth, and finishing requirements before issuing a clear quote.'
		},
		{
			step: '03',
			title: 'CNC machining',
			desc: 'Doors, jalis, and decorative panels are carved and cut at our Nagole workshop.'
		},
		{
			step: '04',
			title: 'Inspection and handover',
			desc: 'Every piece is checked for clean edges and consistent depth prior to delivery.'
		}
	];

	const testimonials = [
		{
			text: 'Woodpecker transformed my ordinary door into a stunning piece of art with their intricate carving skills. The attention to detail was phenomenal and the craftsmanship exceeded my expectations.',
			author: 'Rajesh Kumar',
			role: 'Homeowner, Hyderabad'
		},
		{
			text: 'The personalized service at Woodpecker made the whole experience of customizing my door a breeze. They understood my vision perfectly and delivered exactly what I wanted.',
			author: 'Priya Sharma',
			role: 'Interior Designer'
		},
		{
			text: "I was impressed by Woodpecker's versatility in working with various materials to create beautiful jali cuttings. The quality of their work is outstanding and prices are very reasonable.",
			author: 'Vikram Patel',
			role: 'Business Owner'
		}
	];
</script>

<SeoHead
	title="Woodpecker CNC & Interior Works — Door Carving & Jali Cutting in Hyderabad"
	description="Precision CNC wood carving, jali cutting, door carving, and MDF, WPC, Acrylic, ACP & Plywood cutting services in Nagole, Hyderabad."
/>

<svelte:head>
	{@html `<script type="application/ld+json">${localBusinessJsonLd}</script>`}
</svelte:head>

<!-- 1. Hero (full-width centerpiece logo + balanced two-column intro) -->
<section class="border-b border-wood-ink/8 bg-wood-card px-4 py-12 sm:px-6 lg:py-16">
	<div class="mx-auto max-w-6xl">
		<div class="mx-auto max-w-3xl pb-10">
			<HeroLogo />
		</div>

		<div class="grid items-end gap-8 border-t border-wood-ink/8 pt-10 lg:grid-cols-12">
			<div class="lg:col-span-7">
				<p class="text-sm font-medium text-wood-accent-ink">Nagole, Hyderabad</p>
				<h1
					class="mt-2 text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-wood-primary sm:text-5xl"
					style="font-family: var(--font-display);"
				>
					Door carving and jali cutting machined to your dimensions
				</h1>
				<p class="mt-4 max-w-xl text-base leading-relaxed text-wood-secondary">
					Custom teakwood doors, 3D pooja panels, and architectural partitions cut across Teak,
					MDF, WPC, Acrylic, ACP, and Plywood.
				</p>
				<div class="mt-6 flex flex-wrap items-center gap-3">
					<a
						href="/get-quote"
						class="inline-flex h-11 items-center gap-2 rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card hover:opacity-90 active:scale-[0.98]"
					>
						<Calculator class="h-4 w-4" strokeWidth={1.5} />
						Calculate quote
					</a>
					<a
						href="/services"
						class="inline-flex h-11 items-center gap-2 rounded-lg border border-wood-ink/12 bg-wood-raised/60 px-5 text-sm font-medium text-wood-ink hover:bg-wood-raised active:scale-[0.98]"
					>
						Explore services
						<ArrowRight class="h-4 w-4" strokeWidth={1.5} />
					</a>
				</div>
			</div>

			<div class="grid grid-cols-3 gap-4 rounded-xl border border-wood-ink/8 bg-wood-bg p-5 text-xs lg:col-span-5">
				<div>
					<p class="text-wood-muted">Materials</p>
					<p class="mt-1 text-base font-medium text-wood-ink tabular-nums">6 stocked</p>
				</div>
				<div>
					<p class="text-wood-muted">CNC rates</p>
					<p class="mt-1 text-base font-medium text-wood-ink tabular-nums">From ₹120</p>
				</div>
				<div>
					<p class="text-wood-muted">Google rating</p>
					<p class="mt-1 text-base font-medium text-wood-ink tabular-nums">4.9 / 5</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- 2. Capabilities -->
<section class="border-b border-wood-ink/8 bg-wood-bg px-4 py-12 sm:px-6">
	<div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
		<div class="rounded-xl border border-wood-ink/8 bg-wood-card p-6">
			<h2 class="text-lg font-medium text-wood-primary">Workshop capabilities</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-secondary">
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>2D and 3D door carving and pooja mandir panels</span>
				</li>
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>Jali cutting on MDF, WPC, Acrylic, ACP, and Plywood</span>
				</li>
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>Consistent carving depth and clean edge finishing</span>
				</li>
			</ul>
		</div>

		<div class="rounded-xl border border-wood-ink/8 bg-wood-card p-6">
			<h2 class="text-lg font-medium text-wood-primary">Built for homes and interiors</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-secondary">
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>Patterns scaled to your exact opening and sheet sizes</span>
				</li>
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>Indoor MDF/Teak and weather-resistant WPC/ACP options</span>
				</li>
				<li class="flex items-start gap-2.5">
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent-ink" strokeWidth={1.5} />
					<span>Direct workshop pricing from Nagole, Hyderabad</span>
				</li>
			</ul>
		</div>
	</div>
</section>

<!-- 3. Services -->
<section class="border-b border-wood-ink/8 bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-2xl font-medium text-wood-primary sm:text-3xl">CNC and carving services</h2>
				<p class="mt-1.5 text-sm text-wood-secondary">
					Dedicated machining for residential doors, partitions, and wall panels
				</p>
			</div>
			<a href="/services" class="text-sm font-medium text-wood-accent-ink hover:underline">
				All services
			</a>
		</div>

		<div class="mt-8 grid gap-6 md:grid-cols-3">
			{#each WOODPECKER_SERVICES as service}
				<article
					class="flex flex-col justify-between rounded-xl border border-wood-ink/8 bg-wood-bg p-6"
				>
					<div>
						<h3 class="text-lg font-medium text-wood-primary">{service.name}</h3>
						<p class="mt-2.5 text-sm leading-relaxed text-wood-secondary">
							{service.shortDescription}
						</p>
						<p class="mt-4 font-mono text-xs text-wood-muted tabular-nums">
							From {formatPaiseCompact(service.baseRatePaise)}
							{service.pricingMode === 'per_sqft' ? ' / sq.ft' : ' / piece'}
						</p>
					</div>
					<a
						href="/services/{service.slug}"
						class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-wood-primary hover:text-wood-accent-ink"
					>
						View service
						<ArrowRight class="h-4 w-4" strokeWidth={1.5} />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- 4. Materials -->
<section class="border-b border-wood-ink/8 bg-wood-bg px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-2xl font-medium text-wood-primary sm:text-3xl">Materials we machine</h2>
				<p class="mt-1.5 text-sm text-wood-secondary">
					Teak, MDF, WPC, Acrylic, ACP, and Plywood cut to specification
				</p>
			</div>
			<a href="/materials" class="text-sm font-medium text-wood-accent-ink hover:underline">
				Compare materials
			</a>
		</div>

		<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each WOODPECKER_MATERIALS as mat}
				<div class="rounded-xl border border-wood-ink/8 bg-wood-card p-5">
					<div class="flex items-baseline justify-between gap-2">
						<h3 class="text-base font-medium text-wood-primary">{mat.name}</h3>
						<span class="font-mono text-xs text-wood-muted tabular-nums">
							{formatPaiseCompact(mat.defaultRatePerSqftPaise)}/sq.ft
						</span>
					</div>
					<p class="mt-2 text-sm text-wood-secondary">{mat.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 5. Featured Portfolio -->
<section class="border-b border-wood-ink/8 bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-2xl font-medium text-wood-primary sm:text-3xl">Featured work</h2>
				<p class="mt-1.5 text-sm text-wood-secondary">
					Recent CNC carvings, jali partitions, and custom doors
				</p>
			</div>
			<a href="/portfolio" class="text-sm font-medium text-wood-accent-ink hover:underline">
				Full portfolio
			</a>
		</div>

		{#if data.featuredPortfolio.length > 0}
			<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.featuredPortfolio as item}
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
						<div class="p-4">
							<h3 class="font-medium text-wood-primary group-hover:text-wood-accent-ink">
								{item.title}
							</h3>
							{#if item.description}
								<p class="mt-1 line-clamp-2 text-sm text-wood-secondary">{item.description}</p>
							{/if}
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="mt-8 rounded-xl border border-wood-ink/10 bg-wood-bg p-8">
				<p class="text-sm text-wood-secondary">
					Published portfolio projects from the workshop CMS will appear here automatically.
				</p>
				<a
					href="/get-quote"
					class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-wood-primary hover:underline"
				>
					Request a custom sample or quote
					<ArrowRight class="h-4 w-4" strokeWidth={1.5} />
				</a>
			</div>
		{/if}
	</div>
</section>

<!-- 6. How It Works -->
<section class="border-b border-wood-ink/8 bg-wood-bg px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h2 class="text-2xl font-medium text-wood-primary sm:text-3xl">How the workshop works</h2>
		<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each workflowSteps as item}
				<div class="rounded-xl border border-wood-ink/8 bg-wood-card p-5">
					<span class="font-mono text-xs text-wood-accent-ink tabular-nums">{item.step}</span>
					<h3 class="mt-2 text-base font-medium text-wood-primary">{item.title}</h3>
					<p class="mt-1.5 text-sm text-wood-secondary">{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 7. Quotation Calculator Strip -->
<section class="border-b border-wood-ink/8 bg-wood-card px-4 py-12 sm:px-6">
	<div
		class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl border border-wood-ink/8 bg-wood-raised/70 p-8 md:flex-row md:items-center"
	>
		<div>
			<h2 class="text-xl font-medium text-wood-primary sm:text-2xl">
				Estimate your project online
			</h2>
			<p class="mt-1.5 max-w-xl text-sm text-wood-secondary">
				Choose material, dimensions, thickness, and finishing in the calculator and submit directly
				to our workshop.
			</p>
		</div>
		<a
			href="/get-quote"
			class="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card hover:opacity-90 active:scale-[0.98]"
		>
			<Calculator class="h-4 w-4" strokeWidth={1.5} />
			Open calculator
		</a>
	</div>
</section>

<!-- 8. Customer Testimonials -->
<section class="border-b border-wood-ink/8 bg-wood-bg px-4 py-14 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h2 class="text-2xl font-medium text-wood-primary sm:text-3xl">Client feedback</h2>
		<div class="mt-8 grid gap-6 md:grid-cols-3">
			{#each testimonials as t}
				<blockquote
					class="flex flex-col justify-between rounded-xl border border-wood-ink/8 bg-wood-card p-6"
				>
					<p class="text-sm leading-relaxed text-wood-ink">"{t.text}"</p>
					<footer class="mt-5 border-t border-wood-ink/8 pt-3">
						<p class="text-sm font-medium text-wood-primary">{t.author}</p>
						<p class="text-xs text-wood-muted">{t.role}</p>
					</footer>
				</blockquote>
			{/each}
		</div>
	</div>
</section>

<!-- 9. Contact & Location -->
<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div
		class="mx-auto grid max-w-6xl items-center gap-8 rounded-2xl border border-wood-ink/8 bg-wood-bg p-8 md:grid-cols-2"
	>
		<div>
			<h2 class="text-2xl font-medium text-wood-primary">Visit our Nagole workshop</h2>
			<p class="mt-2 text-sm text-wood-secondary">
				Discuss door carving, jali partitions, or interior CNC projects in person or by phone.
			</p>
			<div class="mt-5 space-y-2 text-sm text-wood-ink">
				<p class="flex items-center gap-2.5">
					<MapPin class="h-4 w-4 text-wood-accent-ink" strokeWidth={1.5} />
					{BUSINESS_CONTACT.location}
				</p>
				<p class="flex items-center gap-2.5">
					<Phone class="h-4 w-4 text-wood-accent-ink" strokeWidth={1.5} />
					<a href={BUSINESS_CONTACT.phoneHref} class="font-medium tabular-nums hover:underline">
						{BUSINESS_CONTACT.phone}
					</a>
				</p>
			</div>
		</div>
		<div class="flex flex-wrap gap-3 md:justify-end">
			<a
				href="/contact"
				class="inline-flex h-10 items-center rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card hover:opacity-90"
			>
				Send a message
			</a>
			<a
				href={BUSINESS_CONTACT.mapsUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex h-10 items-center rounded-lg border border-wood-ink/12 bg-wood-card px-5 text-sm font-medium text-wood-ink hover:bg-wood-raised"
			>
				Open Google Maps
			</a>
		</div>
	</div>
</section>
