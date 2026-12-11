<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { BUSINESS_CONTACT } from '$lib/shared/constants/catalog';
</script>

<SeoHead
	title="Terms & Conditions | Woodpecker CNC & Interior Works"
	description="Terms and conditions for custom CNC carving and cutting services at Woodpecker CNC & Interior Works."
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<article class="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-wood-ink">
		<h1 class="text-3xl font-bold text-wood-primary">Terms &amp; Conditions</h1>
		<p class="text-wood-muted">Last updated: December 2026</p>
		<ul class="list-disc space-y-2.5 pl-5">
			<li>
				Online quotation calculator figures are indicative estimates. Final pricing is confirmed
				after reviewing artwork complexity, material thickness, and finishing requirements.
			</li>
			<li>
				Custom-carved doors, jalis, and cut sheets made to client dimensions cannot be returned or
				exchanged once machining has started.
			</li>
			<li>
				Natural wood (such as Teak) exhibits natural grain and color variations which are inherent
				characteristics of genuine timber.
			</li>
			<li>
				{BUSINESS_CONTACT.name} operates as a non-GST registered business; bills/invoices are issued
				accordingly without GST charges.
			</li>
		</ul>
	</article>
</section>
