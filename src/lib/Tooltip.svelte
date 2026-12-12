<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fade, fly } from 'svelte/transition';

	let { open = false, children }: { open?: boolean; children: Snippet } = $props();
</script>

{#if open}
	<span class="tooltip shadow" in:fly={{ y: 10 }} out:fade>{@render children()}</span>{/if}

<style>
	.tooltip {
		font-size: 0.7rem;
		font-weight: normal;
		z-index: 40;
		background-color: var(--accent);
		color: white;
		padding: 0.2rem 0.4rem;
		border-radius: 5px;
		position: absolute;
		white-space: nowrap;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
	}
</style>
