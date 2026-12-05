<template>
  <footer class="border-t border-slate-700 bg-slate-900/50 py-8 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-slate-400 text-sm">
          © 2025 Gil Gomes. Todos os direitos reservados.
        </p>
        <div
          class="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-sm"
        >
          <span class="flex items-center gap-2">
            <a
              href="/creator-studio"
              class="hover:text-cyan-400 transition-colors"
              >Creator Studio</a
            >
            <span class="text-slate-600" aria-hidden="true">·</span>
            <a
              href="/creator-studio/privacidade"
              class="hover:text-cyan-400 transition-colors"
              >Privacidade</a
            >
          </span>
          <span class="hidden md:inline text-slate-600" aria-hidden="true">|</span>
          <p>
            Desenvolvido com <span class="text-cyan-400">Vue 3</span> e <span class="text-cyan-400">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>
