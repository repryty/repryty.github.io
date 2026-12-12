<script lang="ts">
	// import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/Header.svelte';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import '../app.css';

	export const prerender = true;

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<!-- <link rel="icon" href={favicon} /> -->
	<title>repryty.dev - {page.url.pathname}</title>
</svelte:head>

<Header />

{@render children()}
