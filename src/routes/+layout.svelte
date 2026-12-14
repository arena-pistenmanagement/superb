<script lang="ts">
	// SvelteKit passes params to Svelte 4 routes even when the route has no parameters.
	export let params = {};
	params;
</script>

<svelte:head>
	<title>BFW Superb</title>
</svelte:head>

<slot />
