<script lang="ts">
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
			여기에 있는 요소들만 예쁘게 다듬어 두면, 앞으로 만들 모든 페이지의 완성도가 자동으로 올라갑니다.
		</p>
	</header>

	<hr />

	<!-- 1. 컬러 팔레트 테스트 -->
	<section>
		<h2>1. Colors (색상)</h2>
		<p class="muted">정의한 CSS 변수들이 서로 잘 어울리는지, 글자 대비(Contrast)가 충분한지 확인하세요.</p>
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

		<p>
			일반 본문 텍스트입니다. 한글과 English, 그리고 숫자 1234가 섞였을 때 어색하지 않은지 확인해 보세요.
			가독성을 위해 한 줄의 길이가 너무 길어지지 않도록 조절하고, <strong>중요한 강조(strong)</strong>나
			<a href="#top">링크 스타일(a)</a>, 그리고 <code>inline_code()</code>가 본문 흐름을 깨지 않게 다듬는 게 핵심입니다.
		</p>

		<blockquote>
			인용문(blockquote) 스타일입니다. 글 중간에 핵심 문장이나 메모를 강조할 때 자주 쓰입니다.
		</blockquote>

		<ul>
			<li>순서 없는 목록 첫 번째 항목</li>
			<li>두 번째 항목 — 줄 간격과 들여쓰기를 확인하세요</li>
		</ul>

		<pre><code>{`// 개발자 github.io 필수 요소: 코드 블록
const greeting = (name: string) => {
  return \`Hello, \${name}!\`;
};`}</code></pre>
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
				<button
					class="tag"
					class:active={activeTag === tag}
					onclick={() => (activeTag = tag)}
				>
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
			<article class="card">
				<span class="meta">2026. 12. 10 · Project</span>
				<h3>프로젝트 카드 제목</h3>
				<p class="muted">
					카드 내부의 패딩(padding), 테두리(border) 또는 그림자(box-shadow), 그리고 모서리 둥글기(border-radius)를 테스트하세요.
				</p>
				<div class="row">
					<span class="tag">SvelteKit</span>
					<span class="tag">CSS</span>
				</div>
			</article>

			<article class="card">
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
	/* ==========================================================================
	   ⚠️ 시작하기 전 꼭 알아둘 Svelte <style> 규칙!
	   Svelte의 <style>은 기본적으로 '이 파일 안의 태그들'에만 적용됩니다(Scoped CSS).
	   그래서 :root 나 body 에 스타일을 주려면 아래처럼 :global() 로 감싸야 먹힙니다.
	   (나중에 src/app.css 파일을 만들어 옮길 때는 :global()을 빼면 됩니다.)
	   ========================================================================== */

	/* --------------------------------------------------------------------------
	   STEP 1. 디자인 토큰 (:global(:root)) 정하기 — 여기가 내 디자인 언어의 80%입니다.
	   처음부터 색을 많이 쓰지 말고: 배경색 2개 + 글자색 2개 + 테두리 1개 + 포인트색 딱 1개만!
	   -------------------------------------------------------------------------- */
  :global(:root) {
    /* --canvas: #f7f9fb; */
    --bg: #fdfeff;
    --surface: #ffffff;
    --text: #02050e;
    --text-muted: #555555;
    --border: #18181b1f;
    --accent: #0033b1;

    --font-sans: 'Pretendard', system-ui, sans-serif;
    --font-mono: ui-monospace, monospace;

    --radius: 8px;
    --space-sm: 0.5rem;
    --space-md: 1rem;
    --space-lg: 2rem;
  }

  /* STEP 1 아래에 끼워 넣기 (색상 테스트용 스와치) */
.swatch-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
	gap: 0.75rem;
}

.swatch {
	padding: 1.25rem 1rem;
	border-radius: var(--radius, 8px);
	border: 1px solid var(--border, #e4e4e7);
	color: var(--text, #18181b);
	font-size: 0.85rem;
	font-weight: 600;
}

.swatch-bg {
	background: var(--bg, #fafafa);
}

.swatch-surface {
	background: var(--surface, #ffffff);
}

.swatch-accent {
	background: var(--accent, #2563eb);
	border-color: transparent;
	color: #ffffff; /* 강조색을 밝은 색으로 잡을 거면 여길 어두운 색으로 바꿔보세요 */
}

.swatch-border {
	background: var(--border, #e4e4e7);
} /* */


	/* --------------------------------------------------------------------------
	   STEP 2. 기본 Reset & 전체 컨테이너(.container) 잡기
	   - 모든 요소에 box-sizing: border-box 를 주면 padding 때문에 크기 계산 꼬이는 걸 막습니다.
	   - .container 에 max-width(개인 사이트는 보통 680px ~ 800px 추천)와
	     margin: 0 auto 를 주면 화면 가운데로 예쁘게 모입니다.
	   -------------------------------------------------------------------------- */
	   :global(*) {
	     box-sizing: border-box;
	   }

	   :global(body) {
	     margin: 0;
	     background-color: var(--bg);
	     color: var(--text);
	     font-family: var(--font-sans);
	     line-height: 1.65;  /* <-- 한글 본문은 1.6 ~ 1.75 사이가 가장 읽기 편합니다. */
       padding-top: 2rem;
	   }

	   .container {
      max-width: 720px;
      margin: 0 auto;
      padding: 3rem 2.25rem;
	   }

     hr {
      border: 1px solid var(--border)
     }
	

	/* --------------------------------------------------------------------------
	   STEP 3. 타이포그래피 계층 & 여백 리듬(Vertical Rhythm)
	   - 브라우저 기본 margin이 제각각이라, h1~h3, p, section 간격을 직접 통일하면
	     갑자기 사이트가 엄청 정돈돼 보입니다.
	   - 팁: h1, h2, h3 는 line-height를 본문보다 좁게(1.2 ~ 1.35) 잡아야 단단해 보입니다.
	   - 팁: h1 ~ h3에 letter-spacing: -0.02em 정도로 살짝 좁히면 한글 제목이 깔끔해집니다.
	   --------------------------------------------------------------------------
	   section { margin-block: 2.5rem; }
	   h1, h2, h3 { line-height: 1.25; letter-spacing: -0.02em; }
	   .muted { color: var(--text-muted); }
	   hr { border: none; border-top: 1px solid var(--border); margin-block: 2rem; }

	   a { color: var(--accent); text-underline-offset: 3px; }
	   code { font-family: var(--font-mono); font-size: 0.9em; ... }
	   pre { padding: 1rem; border-radius: var(--radius); overflow-x: auto; ... }
	   blockquote { margin-inline: 0; padding-left: 1rem; border-left: 3px solid var(--accent); }
	*/

	/* --------------------------------------------------------------------------
	   STEP 4. 레이아웃 유틸 (.row, .stack, .swatch-grid, .card-grid)
	   - Flexbox와 Grid만 딱 쓰면 됩니다.
	   - 카드 그리드는 grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) 를 쓰면
	     미디어쿼리(@media) 없이도 모바일에서 자동으로 1열로 떨어집니다!
	   --------------------------------------------------------------------------
	   .row { display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-block: 1rem; }
	   .stack { display: flex; flex-direction: column; gap: var(--space-md); }
	   .swatch-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-sm); }
	   .card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: var(--space-md); }
	*/

	/* --------------------------------------------------------------------------
	   STEP 5. 컴포넌트 스타일 (.btn, .tag, .card, input)
	   - 버튼/인풋은 font-family: inherit 를 안 주면 브라우저 기본 굴림/돋움 폰트가 뜹니다. 꼭 상속시키세요!
	   - :hover, :focus-visible(키보드 탭 이동 시), :disabled, .active 상태까지 챙기면 완성도가 확 올라갑니다.
	   - transition: 0.15s ease 같은 짧은 전환 효과를 줘보세요.
	   --------------------------------------------------------------------------
	   .btn, input, textarea {
	     font-family: inherit;
	     font-size: 0.95rem;
	     border-radius: var(--radius);
	   }

	   .btn {
	     cursor: pointer;
	     padding: 0.5rem 1rem;
	     border: 1px solid var(--border);
	     transition: background-color 0.15s ease, transform 0.1s ease;
	   }
	   .btn:disabled { opacity: 0.5; cursor: not-allowed; }
	   .tag.active { background: var(--accent); color: white; border-color: var(--accent); }

	   .card {
	     background: var(--surface);
	     border: 1px solid var(--border);
	     border-radius: var(--radius);
	     padding: 1.25rem;
	   }
	*/
</style>