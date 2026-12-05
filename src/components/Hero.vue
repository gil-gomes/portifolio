<template>
  <section class="pb-20 pt-16 md:pb-28 md:pt-24">
    <h1 class="text-[clamp(3.25rem,11vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
      <span class="block">Gil</span> <span class="block">Anderson</span>
    </h1>

    <div class="mt-10 grid gap-10 md:grid-cols-[minmax(0,36rem)_1fr] md:items-end">
      <p class="text-xl leading-relaxed text-grafite md:text-2xl">
        Desenvolvedor full stack. Construo aplicações web do layout à API, com
        Vue e Angular no front e Laravel e Nest.js no back. Desde 2020, a maior
        parte do tempo atendendo clientes como autônomo.
      </p>

      <div class="flex flex-col gap-4 md:items-end">
        <p class="flex items-center gap-2 text-grafite">
          <span class="h-2 w-2 rounded-full bg-mandacaru" aria-hidden="true"></span>
          Aberto a vagas e projetos. Petrolina, PE, trabalho remoto.
        </p>
        <div class="flex flex-wrap gap-3">
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-full bg-mandacaru px-6 py-3 font-semibold text-cal transition-colors hover:bg-mandacaru-escuro"
            >Chamar no WhatsApp</a
          >
          <a
            href="#projects"
            class="rounded-full border border-tinta px-6 py-3 font-semibold transition-colors hover:bg-tinta hover:text-cal"
            >Ver trabalhos</a
          >
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { whatsappUrl } from "../contact";
</script>
