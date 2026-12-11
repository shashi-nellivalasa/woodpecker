<script lang="ts">
	import PublicHeader from '$lib/components/public/PublicHeader.svelte';
	import PublicFooter from '$lib/components/public/PublicFooter.svelte';

	let { children } = $props();
</script>

<div class="flex min-h-screen flex-col bg-wood-bg text-wood-ink">
	<PublicHeader />
	<main class="flex-1">
		{@render children()}
	</main>
	<PublicFooter />
</div>
