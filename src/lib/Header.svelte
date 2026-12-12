<script lang="ts">
	import { page } from '$app/state';
	import Logo from './Logo.svelte';

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/posts', label: 'Posts' },
		{ href: '/design', label: 'Design' },
		{ href: '/about', label: 'About' }
	];

	function isActive(href: string) {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}
</script>

<header class="header shadow">
	<div class="wrapper">
		<a href="/"><Logo /></a>
		<nav class="nav">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					aria-current={isActive(item.href) ? 'page' : undefined}
					data-text={item.label}
				>
					{item.label}
				</a>
			{/each}
		</nav>
	</div>
</header>

<style>
	.header {
		height: var(--header-height);
		background-color: var(--surface-alpha);
		position: sticky;
		/* width: 100vw; */
		top: 0;
		z-index: 50;
		font-size: 1.4rem;
		backdrop-filter: blur(20px);
		border-bottom: 1px solid var(--border);
		display: flex;
		justify-content: center;
	}
	.wrapper {
		width: 100%;
		max-width: 1000px;
		gap: 2rem;
		padding-inline: 1rem;
		display: flex;
		align-items: center;
	}
	.wrapper > a {
		display: block;
	}
	.nav {
		display: flex;
		gap: 1.5rem;
	}
	.nav > a {
		color: var(--text);
		text-decoration: none;
		font-weight: 500;
		transition:
			0.3s ease color,
			0.3s ease font-weight;
		display: inline-flex;
		flex-direction: column;
	}
	.nav > a[aria-current='page'] {
		color: var(--accent);
		font-weight: 700;
	}
	nav > a::after {
		content: attr(data-text);
		font-weight: 700;
		height: 0;
		visibility: hidden;
	}
</style>
