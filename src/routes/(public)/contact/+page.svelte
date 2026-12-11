<script lang="ts">
	import { enhance } from '$app/forms';
	import SeoHead from '$lib/components/public/SeoHead.svelte';
	import { BUSINESS_CONTACT } from '$lib/shared/constants/catalog';
	import { Mail, MapPin, Phone } from '@lucide/svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
</script>

<SeoHead
	title="Contact Woodpecker CNC & Interior Works — Nagole, Hyderabad"
	description="Contact Woodpecker CNC & Interior Works in Nagole, Hyderabad for custom door carving, jali cutting, and interior CNC enquiries."
/>

<section class="bg-wood-card px-4 py-14 sm:px-6">
	<div class="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
		<div>
			<h1 class="text-3xl font-medium text-wood-primary sm:text-4xl">Contact</h1>
			<p class="mt-3 text-sm leading-relaxed text-wood-secondary">
				Have a custom door design, jali pattern, or interior project? Send a message or visit our
				Nagole workshop.
			</p>

			<div class="mt-8 space-y-3 rounded-xl border border-wood-ink/8 bg-wood-bg p-6 text-sm">
				<p class="flex items-center gap-3">
					<Phone class="h-4 w-4 text-wood-accent-ink" strokeWidth={1.5} />
					<a href={BUSINESS_CONTACT.phoneHref} class="font-medium tabular-nums hover:underline">
						{BUSINESS_CONTACT.phone}
					</a>
				</p>
				<p class="flex items-center gap-3">
					<Mail class="h-4 w-4 text-wood-accent-ink" strokeWidth={1.5} />
					<a href="mailto:{BUSINESS_CONTACT.email}" class="font-medium hover:underline">
						{BUSINESS_CONTACT.email}
					</a>
				</p>
				<p class="flex items-center gap-3">
					<MapPin class="h-4 w-4 text-wood-accent-ink" strokeWidth={1.5} />
					<a
						href={BUSINESS_CONTACT.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="font-medium hover:underline"
					>
						{BUSINESS_CONTACT.location}
					</a>
				</p>
			</div>
		</div>

		<div class="rounded-xl border border-wood-ink/8 bg-wood-bg p-6">
			{#if form?.success}
				<div class="mb-4 rounded-lg border border-emerald-600/20 bg-emerald-50 p-4 text-sm text-emerald-900">
					Message received (Ref: <code class="font-mono">{form.enquiryId}</code>).
				</div>
			{/if}
			{#if form?.error}
				<div class="mb-4 rounded-lg border border-red-600/20 bg-red-50 p-4 text-sm text-red-800">
					{form.error}
				</div>
			{/if}

			<form
				method="POST"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						await update();
						submitting = false;
					};
				}}
				class="space-y-4"
			>
				<label class="block text-xs font-medium text-wood-secondary">
					Name
					<input
						name="name"
						type="text"
						required
						class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
					/>
				</label>

				<label class="block text-xs font-medium text-wood-secondary">
					Phone
					<input
						name="phone"
						type="tel"
						required
						class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink tabular-nums"
					/>
				</label>

				<label class="block text-xs font-medium text-wood-secondary">
					Email (optional)
					<input
						name="email"
						type="email"
						class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
					/>
				</label>

				<label class="block text-xs font-medium text-wood-secondary">
					Subject
					<input
						name="subject"
						type="text"
						value="Project enquiry"
						class="mt-1 h-10 w-full rounded-lg border border-wood-ink/12 bg-wood-card px-3 text-sm text-wood-ink"
					/>
				</label>

				<label class="block text-xs font-medium text-wood-secondary">
					Message
					<textarea
						name="message"
						rows="4"
						required
						class="mt-1 w-full rounded-lg border border-wood-ink/12 bg-wood-card p-3 text-sm text-wood-ink"
					></textarea>
				</label>

				<button
					type="submit"
					disabled={submitting}
					class="inline-flex h-10 w-full items-center justify-center rounded-lg bg-wood-primary px-5 text-sm font-medium text-wood-card hover:opacity-90 disabled:opacity-60"
				>
					{submitting ? 'Sending' : 'Send message'}
				</button>
			</form>
		</div>
	</div>
</section>
