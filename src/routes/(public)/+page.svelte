<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import HeroLogo from '$lib/components/public/HeroLogo.svelte';
	import {
		BUSINESS_CONTACT,
		WOODPECKER_MATERIALS,
		WOODPECKER_SERVICES
	} from '$lib/shared/constants/catalog';
	import { formatPaiseCompact } from '$lib/shared/formatters/currency';
	import { ArrowRight, Calculator, CheckCircle2, MapPin, Phone } from '@lucide/svelte';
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
			title: 'Share Dimensions & Design',
			desc: 'Tell us your material, size, and pattern or use our online quotation calculator.'
		},
		{
			step: '02',
			title: 'Transparent Estimate',
			desc: 'We review thickness, complexity, and finishing requirements and send a clear quote.'
		},
		{
			step: '03',
			title: 'Precision CNC Machining',
			desc: 'Your doors, jalis, or decorative panels are carved and cut at our Nagole workshop.'
		},
		{
			step: '04',
			title: 'Quality Check & Delivery',
			desc: 'Every piece is inspected for clean edges and finish before handover.'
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
	description="Premium CNC wood carving, jali cutting, door carving, and MDF, WPC, Acrylic, ACP & Plywood cutting services in Nagole, Hyderabad."
/>

<svelte:head>
	{@html `<script type="application/ld+json">${localBusinessJsonLd}</script>`}
</svelte:head>

<!-- 1. Hero -->
<section class="border-b border-wood-primary/10 bg-white px-4 py-16 sm:px-6 lg:py-24">
	<div class="mx-auto max-w-5xl text-center">
		<div class="mb-8">
			<HeroLogo />
		</div>
		<h1 class="text-3xl font-bold tracking-tight text-wood-primary sm:text-5xl">
			Premium Door &amp; MDF Carving,<br class="hidden sm:inline" /> Jali &amp; Plywood Cutting Services
		</h1>
		<p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-wood-muted sm:text-lg">
			Precision CNC carving and jali cutting in Hyderabad. We craft custom teakwood doors,
			decorative wall panels, and interior partitions across MDF, WPC, Acrylic, ACP, and Plywood.
		</p>
		<div class="mt-8 flex flex-wrap items-center justify-center gap-4">
			<a
				href="/get-quote"
				class="inline-flex items-center gap-2 rounded-md bg-wood-accent px-6 py-3 text-sm font-semibold text-wood-primary shadow-sm transition hover:bg-wood-accent/90"
			>
				<Calculator class="h-4 w-4" />
				Calculate &amp; Get Quote
			</a>
			<a
				href="/services"
				class="inline-flex items-center gap-2 rounded-md border-2 border-wood-accent px-6 py-3 text-sm font-semibold text-wood-primary transition hover:bg-wood-accent/15"
			>
				Explore Services
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>

<!-- 2. Capabilities Strip -->
<section class="border-b border-wood-primary/10 bg-wood-bg px-4 py-12 sm:px-6">
	<div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
		<div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-wood-primary/5">
			<h2 class="text-lg font-semibold text-wood-primary">Craftsmanship &amp; Capabilities</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-muted">
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Custom 2D &amp; 3D door carving and pooja mandir panels
				</li>
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Precision CNC jali cutting on MDF, WPC, Acrylic, and ACP
				</li>
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Consistent depth and clean edge finishing
				</li>
			</ul>
		</div>
		<div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-wood-primary/5">
			<h2 class="text-lg font-semibold text-wood-primary">Why Homeowners &amp; Designers Choose Us</h2>
			<ul class="mt-4 space-y-2.5 text-sm text-wood-muted">
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Tailored patterns to match your interior dimensions
				</li>
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Wide material selection beyond wood for indoor &amp; outdoor use
				</li>
				<li class="flex items-start gap-2">
					<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-wood-accent" />
					Transparent pricing from our Nagole, Hyderabad workshop
				</li>
			</ul>
		</div>
	</div>
</section>

<!-- 3. Services -->
<section class="bg-white px-4 py-16 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="text-center">
			<h2 class="text-3xl font-bold text-wood-primary">Our CNC &amp; Carving Services</h2>
			<p class="mt-2 text-sm text-wood-muted">
				Dedicated machining solutions for residential and commercial interiors.
			</p>
		</div>
		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each WOODPECKER_SERVICES as service}
				<article
					class="flex flex-col justify-between rounded-lg border-t-4 border-wood-accent bg-wood-bg p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
				>
					<div>
						<h3 class="text-xl font-semibold text-wood-primary">{service.name}</h3>
						<p class="mt-3 text-sm leading-relaxed text-wood-muted">{service.shortDescription}</p>
						<p class="mt-4 text-xs font-medium text-wood-primary">
							Starting from {formatPaiseCompact(service.baseRatePaise)}
							{service.pricingMode === 'per_sqft' ? '/ sq.ft' : '/ piece'}
						</p>
					</div>
					<a
						href="/services/{service.slug}"
						class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-wood-primary hover:text-wood-accent"
					>
						View Service Details
						<ArrowRight class="h-4 w-4" />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- 4. Materials -->
<section class="bg-wood-bg px-4 py-16 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-3xl font-bold text-wood-primary">Materials We Work With</h2>
				<p class="mt-2 text-sm text-wood-muted">
					Teak, MDF, WPC, Acrylic, ACP, and Plywood cut to your exact specifications.
				</p>
			</div>
			<a href="/materials" class="text-sm font-semibold text-wood-primary hover:underline">
				Compare All Materials &rarr;
			</a>
		</div>

		<div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each WOODPECKER_MATERIALS as mat}
				<div class="rounded-lg bg-white p-5 shadow-sm ring-1 ring-wood-primary/5">
					<div class="flex items-center justify-between">
						<h3 class="font-semibold text-wood-primary">{mat.name}</h3>
						<span class="rounded bg-wood-bg px-2 py-0.5 text-xs font-medium text-wood-muted">
							{formatPaiseCompact(mat.defaultRatePerSqftPaise)}/sq.ft
						</span>
					</div>
					<p class="mt-2 text-sm text-wood-muted">{mat.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 5. Featured Portfolio -->
<section class="bg-white px-4 py-16 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-3xl font-bold text-wood-primary">Featured Work</h2>
				<p class="mt-2 text-sm text-wood-muted">
					Recent CNC carvings, jali partitions, and custom doors.
				</p>
			</div>
			<a href="/portfolio" class="text-sm font-semibold text-wood-primary hover:underline">
				View Full Portfolio &rarr;
			</a>
		</div>

		{#if data.featuredPortfolio.length > 0}
			<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.featuredPortfolio as item}
					<a
						href="/portfolio/{item.slug}"
						class="group overflow-hidden rounded-lg border border-wood-primary/10 bg-wood-bg shadow-sm transition hover:shadow-md"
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
						<div class="p-4">
							<h3 class="font-semibold text-wood-primary">{item.title}</h3>
							{#if item.description}
								<p class="mt-1 line-clamp-2 text-sm text-wood-muted">{item.description}</p>
							{/if}
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="mt-8 rounded-lg border border-dashed border-wood-primary/20 bg-wood-bg p-8 text-center">
				<p class="text-sm text-wood-muted">
					Portfolio projects uploaded in the admin CMS will appear here automatically.
				</p>
				<a
					href="/get-quote"
					class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-wood-primary hover:underline"
				>
					Request a custom sample or quote &rarr;
				</a>
			</div>
		{/if}
	</div>
</section>

<!-- 6. How It Works -->
<section class="bg-wood-bg px-4 py-16 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h2 class="text-center text-3xl font-bold text-wood-primary">How Woodpecker Works</h2>
		<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each workflowSteps as item}
				<div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-wood-primary/5">
					<span class="text-xs font-bold tracking-wider text-wood-accent">{item.step}</span>
					<h3 class="mt-2 font-semibold text-wood-primary">{item.title}</h3>
					<p class="mt-2 text-sm text-wood-muted">{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 7. Quotation Calculator CTA -->
<section class="bg-wood-primary px-4 py-14 text-white sm:px-6">
	<div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
		<div>
			<h2 class="text-2xl font-bold sm:text-3xl">Need an Instant Estimate?</h2>
			<p class="mt-2 max-w-xl text-sm text-white/80">
				Select your material, service, dimensions, and finishing options in our online calculator and
				submit your enquiry directly to our workshop.
			</p>
		</div>
		<a
			href="/get-quote"
			class="inline-flex shrink-0 items-center gap-2 rounded-md bg-wood-accent px-6 py-3 text-sm font-semibold text-wood-primary transition hover:bg-wood-accent/90"
		>
			<Calculator class="h-4 w-4" />
			Open Quotation Calculator
		</a>
	</div>
</section>

<!-- 8. Customer Testimonials -->
<section class="bg-white px-4 py-16 sm:px-6">
	<div class="mx-auto max-w-6xl">
		<h2 class="text-center text-3xl font-bold text-wood-primary">What Our Clients Say</h2>
		<div class="mt-10 grid gap-6 md:grid-cols-3">
			{#each testimonials as t}
				<blockquote class="flex flex-col justify-between rounded-lg border-l-4 border-wood-accent bg-wood-bg p-6 shadow-sm">
					<p class="text-sm italic leading-relaxed text-wood-ink">"{t.text}"</p>
					<footer class="mt-4 flex items-center justify-between border-t border-wood-primary/10 pt-3">
						<div>
							<p class="text-sm font-semibold text-wood-primary">{t.author}</p>
							<p class="text-xs text-wood-muted">{t.role}</p>
						</div>
						<span class="text-sm tracking-widest text-wood-accent" aria-label="5 out of 5 stars">
							★★★★★
						</span>
					</footer>
				</blockquote>
			{/each}
		</div>
	</div>
</section>

<!-- 9. Contact & Location -->
<section class="bg-wood-bg px-4 py-16 sm:px-6">
	<div class="mx-auto grid max-w-5xl items-center gap-8 rounded-xl bg-white p-8 shadow-sm ring-1 ring-wood-primary/10 md:grid-cols-2">
		<div>
			<h2 class="text-2xl font-bold text-wood-primary">Visit Our Nagole Workshop</h2>
			<p class="mt-2 text-sm text-wood-muted">
				Discuss your door carving, jali partition, or interior CNC project in person or over a quick
				call.
			</p>
			<div class="mt-5 space-y-2 text-sm text-wood-ink">
				<p class="flex items-center gap-2">
					<MapPin class="h-4 w-4 text-wood-accent" />
					{BUSINESS_CONTACT.location}
				</p>
				<p class="flex items-center gap-2">
					<Phone class="h-4 w-4 text-wood-accent" />
					<a href={BUSINESS_CONTACT.phoneHref} class="font-medium hover:underline">
						{BUSINESS_CONTACT.phone}
					</a>
				</p>
			</div>
		</div>
		<div class="flex flex-wrap gap-3 md:justify-end">
			<a
				href="/contact"
				class="rounded-md bg-wood-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
			>
				Send a Message
			</a>
			<a
				href={BUSINESS_CONTACT.mapsUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md border border-wood-primary/20 px-5 py-2.5 text-sm font-semibold text-wood-primary transition hover:bg-wood-bg"
			>
				Open Google Maps
			</a>
		</div>
	</div>
</section>
