<script lang="ts">
	import Heading from '#lib/Heading.svelte';

	// 나중에 디자인 수정할 때 상태 변화(hover 외의 active 등)도 테스트해 볼 수 있게 최소한만 넣었어요.
	let activeTag = $state('All');
	const tags = ['All', 'Svelte', 'CSS', 'Design'];
</script>

<!-- 
  [사용 팁]
  지금은 루트(+page.svelte)에서 편하게 스타일을 깎으시고,
  디자인 언어가 어느 정도 잡히면:
  1) :root 변수와 body, h1~h3 같은 공통 스타일은 'src/app.css'로 옮기고 (+layout.svelte에서 import)
  2) 이 파일은 'src/routes/styleguide/+page.svelte' 등으로 옮겨두면 계속 디자인 시안으로 써먹기 좋습니다.
-->

<main class="container">
	<header class="page-header">
		<p class="eyebrow">Design Language Sandbox</p>
		<h1>나만의 디자인 시스템 연습장</h1>
		<p class="lead">
			여기에 있는 요소들만 예쁘게 다듬어 두면, 앞으로 만들 모든 페이지의 완성도가 자동으로
			올라갑니다.
		</p>
	</header>

	<hr />

	<!-- 1. 컬러 팔레트 테스트 -->
	<section>
		<h2>1. Colors (색상)</h2>
		<p class="muted">
			정의한 CSS 변수들이 서로 잘 어울리는지, 글자 대비(Contrast)가 충분한지 확인하세요.
		</p>
		<div class="swatch-grid">
			<div class="swatch swatch-bg">Background</div>
			<div class="swatch swatch-surface">Surface (Card)</div>
			<div class="swatch swatch-accent">Accent (Point)</div>
			<div class="swatch swatch-border">Border</div>
		</div>
	</section>

	<hr />

	<!-- 2. 타이포그래피 (블로그/자기소개에서 제일 중요) -->
	<section>
		<h2>2. Typography (글꼴과 여백)</h2>
		<h1>Heading 1 — 사이트 대제목 (약 32~40px)</h1>
		<h2>Heading 2 — 섹션 제목 (약 24~28px)</h2>
		<h3>Heading 3 — 카드 / 소제목 (약 18~20px)</h3>

		<Heading id="test1">a</Heading>

		<p>
			일반 본문 텍스트입니다. 한글과 English, 그리고 숫자 1234가 섞였을 때 어색하지 않은지 확인해
			보세요. 가독성을 위해 한 줄의 길이가 너무 길어지지 않도록 조절하고, <strong>
				중요한 강조(strong)
			</strong>나
			<a href="#top">링크 스타일(a)</a>, 그리고 <code>inline_code()</code>가 본문 흐름을 깨지 않게
			다듬는 게 핵심입니다.
		</p>

		<blockquote>
			인용문(blockquote) 스타일입니다. 글 중간에 핵심 문장이나 메모를 강조할 때 자주 쓰입니다. Lorem
			ipsum dolor sit amet consectetur adipisicing elit. Autem deleniti, in ipsum minus ex
			doloribus. Voluptates reiciendis dolorem error possimus facilis aliquam et. Explicabo eius
			itaque eos et quibusdam! Magni!
		</blockquote>

		<ul>
			<li>순서 없는 목록 첫 번째 항목</li>
			<li>두 번째 항목 — 줄 간격과 들여쓰기를 확인하세요</li>
		</ul>

		<pre><code
				>{`// 개발자 github.io 필수 요소: 코드 블록
const greeting = (name: string) => {
  return \`Hello, \${name}!\`;
};`}</code
			></pre>
	</section>

	<hr />

	<!-- 3. 버튼, 뱃지, 입력창 (인터랙션 요소) -->
	<section>
		<h2>3. Interactive & Forms</h2>

		<div class="row">
			<button class="btn btn-primary">Primary 버튼</button>
			<button class="btn btn-secondary">Secondary 버튼</button>
			<button class="btn" disabled>Disabled 버튼</button>
		</div>

		<div class="row">
			{#each tags as tag}
				<button class="tag" class:active={activeTag === tag} onclick={() => (activeTag = tag)}>
					{tag}
				</button>
			{/each}
		</div>

		<form class="stack" onsubmit={(e) => e.preventDefault()}>
			<label class="field">
				<span>이메일 또는 검색창 (Input)</span>
				<input type="text" placeholder="hello@example.com" />
			</label>
			<label class="field">
				<span>메모 (Textarea)</span>
				<textarea rows="3" placeholder="내용을 입력하세요..."></textarea>
			</label>
		</form>
	</section>

	<hr />

	<!-- 4. 카드 & 리스트 (프로젝트/포스트 목록) -->
	<section>
		<h2>4. Cards & Surface (레이아웃 묶음)</h2>
		<div class="card-grid">
			<article class="card shadow">
				<span class="meta">2026. 12. 10 · Project</span>
				<h3>프로젝트 카드 제목</h3>
				<p class="muted">
					카드 내부의 패딩(padding), 테두리(border) 또는 그림자(box-shadow), 그리고 모서리
					둥글기(border-radius)를 테스트하세요.
				</p>
				<div class="row">
					<span class="tag">SvelteKit</span>
					<span class="tag">CSS</span>
				</div>
			</article>

			<article class="card shadow">
				<span class="meta">2026. 12. 08 · Note</span>
				<h3>두 번째 카드</h3>
				<p class="muted">
					두 카드 사이의 간격(gap)과 모바일 화면으로 줄였을 때 어떻게 배치될지 확인해 보세요.
				</p>
				<a href="#top" class="card-link">자세히 보기 →</a>
			</article>
		</div>
	</section>
</main>

<style>
	:global(:root) {
		/* --canvas: #f7f9fb; */
		--bg: #f9fafc;
		--surface: #ffffff;
		--surface-alpha: #ffffffcb;
		--text: #02050e;
		--text-muted: #555555;
		--border: #18181b1f;
		--accent: #275bff;
		--accent-muted: #b2c4ff;

		--font-sans: 'Pretendard', system-ui, sans-serif;
		--font-mono: ui-monospace, monospace;

		--radius: 0;
		--space-sm: 0.5rem;
		--space-md: 1rem;
		--space-lg: 2rem;

		--header-height: 5rem;
	}

	* {
		box-sizing: border-box;
	}

	:global(body) {
		margin: 0;
		background-color: var(--bg);
		color: var(--text);
		font-family: var(--font-sans);
		line-height: 1.65; /* <-- 한글 본문은 1.6 ~ 1.75 사이가 가장 읽기 편합니다. */
		/* padding-top: 2rem; */
	}

	.container {
		max-width: 720px;
		margin: 0 auto;
		padding: 3rem 2.25rem;
	}

	section {
		margin-block: 2.5rem;
	}
	h1,
	h2,
	h3 {
		line-height: 1.25;
		letter-spacing: -0.02em;
	}
	.muted {
		color: var(--text-muted);
	}
	hr {
		border: none;
		border-top: 1px solid var(--border);
		margin-block: 2rem;
	}

	a {
		color: var(--accent);
		text-underline-offset: 3px;
	}
	code {
		font-family: var(--font-mono);
		font-size: 0.9em;
	}
	pre {
		padding: 1rem;
		border-radius: var(--radius);
		overflow-x: auto;
		background-color: var(--surface);
	}
	blockquote {
		position: relative; /* ::before/::after의 기준점 */
		margin-inline: 0;
		padding: 0.75rem 1rem 0.75rem 2.25rem; /* 왼쪽은 마크 자리만큼 비움 */
		background-color: var(--surface);
	}
	/* 세로 막대: 높이가 내용 따라 변하므로 기울이지 않음 */
	blockquote::before {
		content: '';
		position: absolute;
		inset-block: 0;
		left: 0;
		width: 0.25rem;
		background: var(--accent);
	}
	/* 로고 조각 마크: 크기 고정이라 몇 줄이든 사선이 안정적 */
	blockquote::after {
		content: '';
		position: absolute;
		top: 1.025rem; /* 첫 줄 높이에 맞춤 */
		left: 1.1rem;
		width: 0.55rem;
		height: 1.1rem;
		background: var(--accent-muted);
		transform: skewX(-24deg);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
		margin-block: 1rem;
	}
	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}
	.card-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: var(--space-md);
	}

	.shadow {
		box-shadow: 0 0.6rem 1.3rem #00000010;
	}

	.btn,
	input,
	textarea {
		font-family: inherit;
		font-size: 0.9rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		padding: 0.4rem 0.6rem;
	}

	.btn {
		cursor: pointer;
		border: 1px solid var(--border);
		transition:
			background-color 0.15s ease,
			transform 0.1s ease;
	}
	.btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	.tag {
		background-color: var(--surface);
		border: 1px solid var(--border);
		padding: 0.3rem 0.5rem;
		border-radius: var(--radius);
	}
	.tag.active {
		background: var(--accent);
		color: white;
	}

	.card {
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.25rem;
	}
</style>
