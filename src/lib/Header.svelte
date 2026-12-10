<script lang="ts">
	import { page } from '$app/state';
	import logo from '#lib/assets/repryty_logo.svg';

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
	<img src={logo} alt="The logo of repryty" class="logo" />
	<nav class="nav">
		{#each navItems as item (item.href)}
			<a
				href={item.href}
				aria-current={isActive(item.href) ? 'page' : undefined}
				class={isActive(item.href) ? 'current' : undefined}
			>
				{item.label}
			</a>
		{/each}
	</nav>
</header>

<style>
	.header {
		height: 6rem;
		background-color: var(--surface-alpha);
		display: flex;
		align-items: center;
		position: sticky;
		/* width: 100vw; */
		top: 0;
		z-index: 50;
		padding: 2rem;
		gap: 2rem;
		font-size: 1.4rem;
		backdrop-filter: blur(20px);
	}
	.nav {
		display: flex;
		justify-content: space-evenly;
		gap: 1.5rem;
	}
	.nav > a {
		color: var(--text);
		text-decoration: none;
		font-weight: 500;
	}
	.nav > a.current {
		color: var(--accent);
		font-weight: 700;
	}
	.logo {
		height: 3.5rem;
	}
</style>
