<script lang="ts">
	import ServiceDetailPage from '$lib/components/public/ServiceDetailPage.svelte';
	import { WOODPECKER_SERVICES } from '$lib/shared/constants/catalog';

	const service = WOODPECKER_SERVICES[0];
</script>

<ServiceDetailPage
	{service}
	seoTitle="CNC Wood Carving Services in Hyderabad | Woodpecker"
	seoDescription="Custom 2D and 3D CNC wood carving on Teak, MDF, WPC, and Plywood for pooja panels, wall decor, and furniture in Hyderabad."
	overview="We deliver high-precision 2D and 3D CNC carving for pooja mandirs, decorative wall panels, bed headboards, and bespoke interior woodwork across Teak, MDF, WPC, and Plywood."
/>
