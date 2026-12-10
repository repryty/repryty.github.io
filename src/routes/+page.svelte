<script lang="ts">
  // Svelte 5의 반응형 상태 선언($state)
  let count = $state(0);
</script>

<main class="mx-auto max-w-2xl p-8">
  <h1 class="text-3xl font-bold">공사중...</h1>
  <p class="mt-2 text-gray-600">Arch Linux + SvelteKit으로 만든 첫 공간입니다.</p>

  <button
    onclick={() => count++}
    class="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
  >
    방문 인사 누르기: {count}
  </button>
</main>