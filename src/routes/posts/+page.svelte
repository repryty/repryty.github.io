<script lang="ts">
	// import Heading from '#lib/Heading.svelte';
	// import { resolve } from '$app/paths';
	// import type { PageProps } from './$types';

	// let { data }: PageProps = $props();

	// import Post from '../../posts/hello-world.md';
	import { getPosts } from '#lib/posts.ts';

	// const { title, date, description, tags } = PostMetadata as {
	// 	title: string;
	// 	date: string;
	// 	description: string;
	// 	tags: Array<string>;
	// };

	const postList = getPosts();
</script>

<section class="container">
	<!-- <h1>{title}</h1>
	<b>{date}</b>
	<br />
	{description}
	<br />
	{#each tags as tag (tag)}
		<span class="tag">{tag}</span>
	{/each}
	<hr />
	<Post /> -->
	<div class="card-grid">
		{#each postList as post (post.slug)}
			<div class="card">
				<h1>{post.title}</h1>
				<span>{post.date}</span>
				{#each post.tags as tag (tag)}
					<span class="tag">{tag}</span>
				{/each}
				{#if post.description}<p>{post.description}</p>{/if}
			</div>
		{/each}
	</div>

	<!-- <button
		onclick={() => {
			console.log(metas);
		}}
	>
		test
	</button> -->
</section>

<!--
<section class="container">
	<h1>Posts</h1>

	{#if data.posts.length === 0}
		<p>아직 글이 없습니다.</p>
	{:else}
		<ul class="post-list">
			{#each data.posts as post (post.slug)}
				<li>
					<a href={resolve('/posts/[slug]', { slug: post.slug })}>
						<h2>{post.title}</h2>
						<time datetime={post.date}>{post.date}</time>
						{#if post.description}
							<p>{post.description}</p>
						{/if}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
-->

<style>
</style>
