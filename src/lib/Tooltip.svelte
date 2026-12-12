<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fade, fly } from 'svelte/transition';

	let {
		open = false,
		variant = 'surface',
		children
	}: { open?: boolean; variant?: string; children: Snippet } = $props();
</script>

{#if open}
	<span class={['tooltip', 'shadow', variant]} in:fly={{ y: 10 }} out:fade>
		{@render children()}
	</span>{/if}

<style>
	.tooltip {
		font-size: 0.7rem;
		font-weight: normal;
		z-index: 40;
		padding: 0.2rem 0.4rem;
		border-radius: 5px;
		position: absolute;
		white-space: nowrap;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
	}
	.surface {
		background-color: var(--surface);
		color: black;
	}
	.accent {
		background-color: var(--accent);
		color: white;
	}
	.red {
		background-color: var(--red);
		color: white;
	}
	.green {
		background-color: var(--green);
		color: white;
	}
</style>
