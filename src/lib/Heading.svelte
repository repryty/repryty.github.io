<script lang="ts">
	import type { Snippet } from 'svelte';
	import Tooltip from './Tooltip.svelte';

	let {
		level = 2,
		id,
		children
	}: { level?: 1 | 2 | 3 | 4 | 5 | 6; id: string; children: Snippet } = $props();

	let copied = $state(false);
	let timerId: ReturnType<typeof setTimeout>;

	async function copyHeadingLink() {
		const url = new URL(location.href);
		url.hash = id;
		try {
			await navigator.clipboard.writeText(url.href);
			copied = true;
			clearTimeout(timerId);
			timerId = setTimeout(function () {
				copied = false;
			}, 2000);
		} catch (e) {
			console.log(e);
		}
	}
</script>

<!-- 태그 자체를 변수로 지정한다. -->
<svelte:element this={`h${level}`} {id} class="heading">
	<span class="anchor-wrapper">
		<button class="anchor" title="단락 링크 복사" aria-label="anchor" onclick={copyHeadingLink}
		></button>
		<Tooltip open={copied} variant="accent">복사 완료!</Tooltip>
	</span>
	<a href="#{id}">{@render children()}</a>
	<!-- <button
		onclick={function () {
			copied = true;
		}}
	>
		test
	</button> -->
</svelte:element>

<style>
	.anchor {
		border: 0;
		display: inline-block;
		background: 0;
		width: 0.8rem;
		height: 1.6rem;
		transform: skewX(-24deg);
		transition: 0.1s ease background;
	}
	.anchor-wrapper {
		position: absolute;
		top: 0.4rem;
		left: 0.5rem;
	}

	.heading {
		display: block;
		position: relative;
		scroll-margin-top: var(--header-height);
		margin-left: -2rem;
		padding-left: 2rem;
	}
	.heading > a {
		display: inline-block;
		text-decoration: none;
		width: 100%;
		color: var(--text);
		border-bottom: 1px solid var(--border);
		position: relative;
	}

	.heading:hover .anchor {
		background: var(--accent-muted);
	}
	.heading .anchor:active {
		background: var(--accent);
	}
</style>
