<template>
  <header class="sticky top-0 z-50 border-b border-linha bg-cal/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <a href="#" class="text-lg font-bold tracking-tight">Gil Anderson</a>

      <div class="hidden items-center gap-8 md:flex">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-grafite transition-colors hover:text-tinta"
          >{{ link.label }}</a
        >
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full bg-tinta px-4 py-2 text-sm font-semibold text-cal transition-colors hover:bg-mandacaru"
          >Chamar no WhatsApp</a
        >
      </div>

      <button
        type="button"
        class="-mr-2 p-2 md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="menu-mobile"
        :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="menuOpen = !menuOpen"
      >
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="menuOpen" stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          <path v-else stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </nav>

    <div v-if="menuOpen" id="menu-mobile" class="border-t border-linha px-5 pb-5 pt-3 md:hidden">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="block py-2 text-lg"
        @click="menuOpen = false"
        >{{ link.label }}</a
      >
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-3 block rounded-full bg-tinta px-4 py-3 text-center font-semibold text-cal"
        >Chamar no WhatsApp</a
      >
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { whatsappUrl } from "../contact";

const menuOpen = ref(false);
const links = [
  { href: "#projects", label: "Trabalhos" },
  { href: "#experience", label: "Experiência" },
  { href: "#about", label: "Sobre" },
  { href: "#contact", label: "Contato" },
];
</script>
