<script lang="ts">
	import { page } from '$app/state';
	import Logo from './Logo.svelte';

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/design', label: 'Design' }
	];

	function isActive(href: string) {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}
</script>

<header class="header shadow">
	<Logo />
	<nav class="nav">
		{#each navItems as item (item.href)}
			<a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
				{item.label}
			</a>
		{/each}
	</nav>
</header>

<style>
	.header {
		height: var(--header-height);
		background-color: var(--surface-alpha);
		display: flex;
		align-items: center;
		position: sticky;
		/* width: 100vw; */
		top: 0;
		z-index: 50;
		padding-inline: 2rem;
		gap: 2rem;
		font-size: 1.4rem;
		backdrop-filter: blur(20px);
		border-bottom: 1px solid var(--border);
	}
	.nav {
		display: flex;
		gap: 1.5rem;
	}
	.nav > a {
		color: var(--text);
		text-decoration: none;
		font-weight: 500;
	}
	.nav > a[aria-current='page'] {
		color: var(--accent);
		font-weight: 700;
	}
</style>
