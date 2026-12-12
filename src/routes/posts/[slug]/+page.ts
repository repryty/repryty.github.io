// import { error } from '@sveltejs/kit';
// import { getPosts, loadPost } from '#lib/posts.ts';
// import type { EntryGenerator, PageLoad } from './$types';

// // 정적 빌드 때 어떤 slug 페이지들을 미리 만들지 알려준다
// export const entries: EntryGenerator = () => {
// 	return getPosts().map((post) => ({ slug: post.slug }));
// };

// export const load: PageLoad = async ({ params }) => {
// 	const meta = getPosts().find((post) => post.slug === params.slug);
// 	const component = meta && (await loadPost(params.slug));

// 	if (!meta || !component) error(404, '글을 찾을 수 없습니다.');

// 	return { meta, component };
// };
