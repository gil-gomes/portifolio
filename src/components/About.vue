<template>
  <section id="about" class="py-14 md:py-20">
    <h2 class="text-4xl font-bold tracking-tight md:text-5xl">Sobre</h2>

    <div class="mt-14 grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div class="max-w-prose space-y-5 text-lg leading-relaxed">
        <p>
          Sou de Petrolina, no sertão de Pernambuco. Comecei no técnico em
          informática e me formei em Licenciatura em Computação no IF
          Sertão-PE.
        </p>
        <p class="text-grafite">
          Trabalho com desenvolvimento web desde 2020, entre agência, empresa de
          software e clientes próprios. Como autônomo, cuido do projeto
          inteiro: entender o problema com o cliente, definir o escopo, escrever
          o código e colocar no ar.
        </p>
      </div>

      <dl class="space-y-6">
        <div v-for="grupo in stack" :key="grupo.area">
          <dt class="font-bold">{{ grupo.area }}</dt>
          <dd class="mt-1 leading-relaxed text-grafite">{{ grupo.itens }}</dd>
        </div>
        <div>
          <dt class="font-bold">Formação</dt>
          <dd class="mt-1 leading-relaxed text-grafite">
            Licenciatura em Computação, IF Sertão-PE, campus Petrolina.
            Técnico em Informática, CETEP Sertão do São Francisco.
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
const stack = [
  { area: "Front-end", itens: "Vue 3, Angular, TypeScript, Pinia, RxJS, Ionic, Quasar, Tailwind CSS" },
  { area: "Back-end", itens: "Laravel, Nest.js, Node.js, PHP, MySQL, APIs REST" },
  { area: "Ferramentas", itens: "Git, GitHub, GitLab, Firebase, Netlify" },
];
</script>
