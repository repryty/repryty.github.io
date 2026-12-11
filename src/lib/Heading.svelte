<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		level = 2,
		id,
		children
	}: { level?: 1 | 2 | 3 | 4 | 5 | 6; id: string; children: Snippet } = $props();
</script>

<!-- 태그 자체를 변수로 지정한다. -->
<svelte:element this={`h${level}`} {id} class="heading">
	<button class="anchor" title="단락 링크 복사" aria-label="anchor"></button>
	<a href="#{id}">{@render children()}</a>
</svelte:element>

<style>
	.heading {
		display: block;
		position: relative;
		scroll-margin-top: var(--header-height);
	}
	.heading > a {
		display: inline-block;
		text-decoration: none;
		width: 100%;
		color: var(--text);
		border-bottom: 1px solid var(--border);
	}
	.anchor {
		border: 0;
		display: inline-block;
		background: 0;
		position: absolute;
		width: 0.8rem;
		height: 1.6rem;
		top: 0.8rem;
		left: -2rem;
		transform: skewX(-24deg);
		transition: 0.2s ease background;
	}
	.heading:hover .anchor {
		background: var(--accent);
	}
</style>
