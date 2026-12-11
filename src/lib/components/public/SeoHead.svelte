<script lang="ts">
	import { page } from '$app/stores';

	interface Props {
		title: string;
		description: string;
		type?: string;
	}

	let { title, description, type = 'website' }: Props = $props();
	const canonicalUrl = $derived(`https://woodpeckerhyd.in${$page.url.pathname}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:site_name" content="Woodpecker CNC & Interior Works" />
</svelte:head>
