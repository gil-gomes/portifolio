<template>
  <footer class="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-10 text-sm text-grafite sm:flex-row sm:justify-between sm:px-8">
    <p>© {{ ano }} Gil Anderson</p>
    <p class="flex gap-5">
      <a href="/creator-studio" class="hover:text-tinta">Creator Studio</a>
      <a href="/creator-studio/privacidade" class="hover:text-tinta">Privacidade do Creator Studio</a>
    </p>
  </footer>
</template>

<script setup lang="ts">
const ano = new Date().getFullYear();
</script>
