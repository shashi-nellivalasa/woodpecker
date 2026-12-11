<script lang="ts">
	import ServiceDetailPage from '$lib/components/public/ServiceDetailPage.svelte';
	import { WOODPECKER_SERVICES } from '$lib/shared/constants/catalog';

	const service = WOODPECKER_SERVICES[1];
</script>

<ServiceDetailPage
	{service}
	seoTitle="CNC Jali Cutting Services (MDF, WPC, Acrylic, ACP) | Woodpecker"
	seoDescription="Custom CNC jali cutting in MDF, WPC, Acrylic, ACP, and Plywood for room dividers, ceilings, and exterior elevations in Hyderabad."
	overview="Our CNC jali cutting service produces crisp geometric, floral, and traditional lattice screens for living room partitions, false ceilings, balcony privacy screens, and commercial facades."
/>
