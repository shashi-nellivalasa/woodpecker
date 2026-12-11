<script lang="ts">
	import { BUSINESS_CONTACT } from '$lib/shared/constants/catalog';
	import { Mail, MapPin, Phone, Star } from '@lucide/svelte';
</script>

<footer class="border-t border-wood-ink/10 bg-[#12110f] text-[#efe9de]">
	<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
		<div class="grid gap-8 md:grid-cols-3">
			<div>
				<h3 class="text-base font-medium text-[#efe9de]">{BUSINESS_CONTACT.name}</h3>
				<p class="mt-2 max-w-xs text-sm leading-relaxed text-[#aaa398]">
					Custom CNC wood carving, jali cutting, door carving, and precision sheet cutting in
					Hyderabad.
				</p>
			</div>

			<div class="space-y-2.5 text-sm">
				<h4 class="font-medium text-[#efe9de]">Workshop</h4>
				<p class="flex items-center gap-2.5 text-[#aaa398]">
					<Phone class="h-4 w-4 shrink-0 text-[#8a847a]" strokeWidth={1.5} />
					<a href={BUSINESS_CONTACT.phoneHref} class="tabular-nums hover:text-[#efe9de]">
						{BUSINESS_CONTACT.phone}
					</a>
				</p>
				<p class="flex items-center gap-2.5 text-[#aaa398]">
					<Mail class="h-4 w-4 shrink-0 text-[#8a847a]" strokeWidth={1.5} />
					<a href="mailto:{BUSINESS_CONTACT.email}" class="hover:text-[#efe9de]">
						{BUSINESS_CONTACT.email}
					</a>
				</p>
				<p class="flex items-center gap-2.5 text-[#aaa398]">
					<MapPin class="h-4 w-4 shrink-0 text-[#8a847a]" strokeWidth={1.5} />
					<a
						href={BUSINESS_CONTACT.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-[#efe9de]"
					>
						{BUSINESS_CONTACT.location}
					</a>
				</p>
				<p class="flex items-center gap-2.5 text-[#aaa398]">
					<Star class="h-4 w-4 shrink-0 text-wood-accent" strokeWidth={1.5} />
					<a
						href={BUSINESS_CONTACT.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:text-[#efe9de]"
					>
						{BUSINESS_CONTACT.ratingText}
					</a>
				</p>
			</div>

			<div class="space-y-2 text-sm">
				<h4 class="font-medium text-[#efe9de]">Navigation</h4>
				<ul class="space-y-1.5 text-[#aaa398]">
					<li><a href="/services" class="hover:text-[#efe9de]">Services</a></li>
					<li><a href="/materials" class="hover:text-[#efe9de]">Materials</a></li>
					<li><a href="/portfolio" class="hover:text-[#efe9de]">Portfolio</a></li>
					<li><a href="/get-quote" class="hover:text-[#efe9de]">Quotation calculator</a></li>
					<li><a href="/privacy-policy" class="hover:text-[#efe9de]">Privacy policy</a></li>
					<li><a href="/terms" class="hover:text-[#efe9de]">Terms and conditions</a></li>
				</ul>
			</div>
		</div>

		<div class="mt-10 border-t border-[#efe9de]/8 pt-6 text-xs text-[#8a847a]">
			<p>&copy; {new Date().getFullYear()} {BUSINESS_CONTACT.name}</p>
		</div>
	</div>
</footer>
