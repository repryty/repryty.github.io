// .md 파일을 import 하면 Svelte 컴포넌트가 나온다고 TypeScript에 알려주는 선언
declare module '*.md' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}
