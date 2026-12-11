<script lang="ts">
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { BUSINESS_CONTACT } from '$lib/shared/constants/catalog';
</script>

<SeoHead
	title="Privacy Policy | Woodpecker CNC & Interior Works"
	description="Privacy policy for Woodpecker CNC & Interior Works (woodpeckerhyd.in)."
/>

<section class="bg-white px-4 py-14 sm:px-6">
	<article class="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-wood-ink">
		<h1 class="text-3xl font-bold text-wood-primary">Privacy Policy</h1>
		<p class="text-wood-muted">Last updated: December 2026</p>
		<p>
			{BUSINESS_CONTACT.name} respects your privacy. Information submitted through our quotation
			calculator or contact forms (such as your name, phone number, email address, and project
			dimensions) is used solely to prepare estimates, fulfill CNC orders, and communicate with you
			about your project.
		</p>
		<p>
			We do not sell or rent customer contact details to third parties. For questions or data
			removal requests, contact us at{' '}
			<a href="mailto:{BUSINESS_CONTACT.email}" class="font-medium text-wood-primary underline">
				{BUSINESS_CONTACT.email}
			</a>{' '}
			or {BUSINESS_CONTACT.phone}.
		</p>
	</article>
</section>
