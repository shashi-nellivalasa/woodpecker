<script lang="ts">
	import ServiceDetailPage from '$lib/components/public/ServiceDetailPage.svelte';
	import { WOODPECKER_SERVICES } from '$lib/shared/constants/catalog';

	const service = WOODPECKER_SERVICES[2];
</script>

<ServiceDetailPage
	{service}
	seoTitle="Custom Wooden Door Carving Services in Hyderabad | Woodpecker"
	seoDescription="Personalized CNC main door and interior door carving on Teak wood and flush doors in Nagole, Hyderabad."
	overview="Transform main entrance doors and interior doors into architectural statements. Choose from classic traditional motifs, temple patterns, or clean contemporary reliefs."
/>
