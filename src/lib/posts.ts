// export interface PostMeta {
// 	slug: string;
// 	title: string;
// 	date: string;
// 	description?: string;
// 	tags?: string[];
// 	draft?: boolean;
// }

// // 빌드 시점에 src/posts 안의 모든 .md 파일의 frontmatter만 가져온다
// const metadataModules = import.meta.glob<Record<string, unknown> | undefined>('/src/posts/*.md', {
// 	query: '?metadata',
// 	import: 'metadata',
// 	eager: true
// });

// function slugFromPath(path: string) {
// 	return path.split('/').pop()!.replace(/\.md$/, '');
// }

// function toDateString(value: unknown) {
// 	if (value instanceof Date) return value.toISOString().slice(0, 10);
// 	return typeof value === 'string' ? value : '';
// }

// /** 공개된 모든 글의 정보를 최신순으로 반환 */
// export function getPosts(): PostMeta[] {
// 	return Object.entries(metadataModules)
// 		.map(([path, meta = {}]) => ({
// 			...(meta as Partial<PostMeta>),
// 			slug: slugFromPath(path),
// 			title: typeof meta.title === 'string' ? meta.title : slugFromPath(path),
// 			date: toDateString(meta.date)
// 		}))
// 		.filter((post) => !post.draft)
// 		.sort((a, b) => b.date.localeCompare(a.date));
// }

// // 글 본문(컴포넌트)은 필요할 때만 불러오도록 eager 없이 가져온다
// const postModules = import.meta.glob<{ default: import('svelte').Component }>('/src/posts/*.md');

// /** slug에 해당하는 글 컴포넌트를 불러온다. 없으면 undefined */
// export async function loadPost(slug: string) {
// 	const importer = postModules[`/src/posts/${slug}.md`];
// 	if (!importer) return undefined;
// 	const module = await importer();
// 	return module.default;
// }

// =============

export type PostMetadata = {
	title: string;
	date: string;
	description?: string;
	tags?: Array<string>;
	draft?: boolean;
};

export const postMetadataByPath = import.meta.glob<PostMetadata>('/src/posts/*.md', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

export function getPosts() {
	const postEntries = Object.entries(postMetadataByPath);

	return postEntries
		.map(([path, metadata]) => {
			const pathParts = path.split('/');
			const fileName = pathParts[pathParts.length - 1];
			const slug = fileName.slice(0, -3);

			return {
				slug,
				...metadata
			};
		})
		.filter((post) => {
			return !post.draft;
		})
		.sort((a, b) => {
			return b.date.localeCompare(a.date);
		});
}
