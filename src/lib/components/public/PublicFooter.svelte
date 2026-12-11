<script lang="ts">
	import { BUSINESS_CONTACT } from '$lib/shared/constants/catalog';
	import { Mail, MapPin, Phone, Star } from '@lucide/svelte';
</script>

<footer class="bg-[#1a1a1a] text-white">
	<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
		<div class="grid gap-8 md:grid-cols-3">
			<div>
				<h3 class="text-lg font-semibold text-wood-accent">{BUSINESS_CONTACT.name}</h3>
				<p class="mt-2 text-sm leading-relaxed text-white/75">
					Custom CNC wood carving, Jali cutting, door carving, and precision sheet cutting in
					Hyderabad.
				</p>
			</div>

			<div class="space-y-2.5 text-sm">
				<h4 class="font-semibold text-white">Contact</h4>
				<p class="flex items-center gap-2 text-white/80">
					<Phone class="h-4 w-4 shrink-0 text-wood-accent" />
					<a href={BUSINESS_CONTACT.phoneHref} class="hover:text-wood-accent">
						{BUSINESS_CONTACT.phone}
					</a>
				</p>
				<p class="flex items-center gap-2 text-white/80">
					<Mail class="h-4 w-4 shrink-0 text-wood-accent" />
					<a href="mailto:{BUSINESS_CONTACT.email}" class="hover:text-wood-accent">
						{BUSINESS_CONTACT.email}
					</a>
				</p>
				<p class="flex items-center gap-2 text-white/80">
					<MapPin class="h-4 w-4 shrink-0 text-wood-accent" />
					<a
						href={BUSINESS_CONTACT.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-wood-accent"
					>
						{BUSINESS_CONTACT.location}
					</a>
				</p>
				<p class="flex items-center gap-2 text-white/80">
					<Star class="h-4 w-4 shrink-0 text-wood-accent" />
					<a
						href={BUSINESS_CONTACT.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-wood-accent"
					>
						{BUSINESS_CONTACT.ratingText}
					</a>
				</p>
			</div>

			<div class="space-y-2 text-sm">
				<h4 class="font-semibold text-white">Quick Links</h4>
				<ul class="space-y-1.5 text-white/75">
					<li><a href="/services" class="hover:text-wood-accent">Services</a></li>
					<li><a href="/materials" class="hover:text-wood-accent">Materials</a></li>
					<li><a href="/portfolio" class="hover:text-wood-accent">Portfolio</a></li>
					<li><a href="/get-quote" class="hover:text-wood-accent">Quotation Calculator</a></li>
					<li><a href="/privacy-policy" class="hover:text-wood-accent">Privacy Policy</a></li>
					<li><a href="/terms" class="hover:text-wood-accent">Terms &amp; Conditions</a></li>
				</ul>
			</div>
		</div>

		<div class="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60">
			<p>&copy; {new Date().getFullYear()} {BUSINESS_CONTACT.name}. All rights reserved.</p>
		</div>
	</div>
</footer>
