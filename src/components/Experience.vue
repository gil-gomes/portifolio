<template>
  <section id="experience" class="py-14 md:py-20">
    <h2 class="text-4xl font-bold tracking-tight md:text-5xl">Experiência</h2>

    <ol class="mt-14">
      <li
        v-for="item in experiencias"
        :key="item.empresa"
        class="grid gap-3 border-t border-linha py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12"
      >
        <p class="text-grafite tabular-nums">{{ item.periodo }}</p>
        <div class="max-w-prose">
          <h3 class="text-xl font-bold">{{ item.cargo }}</h3>
          <p class="text-mandacaru">{{ item.empresa }}</p>
          <p class="mt-3 leading-relaxed text-grafite">{{ item.descricao }}</p>

          <ul v-if="item.projetos" class="mt-5 space-y-4">
            <li v-for="p in item.projetos" :key="p.nome" class="border-l-2 border-linha pl-4">
              <p class="font-semibold">
                {{ p.nome }} <span class="font-normal text-grafite tabular-nums">{{ p.periodo }}</span>
              </p>
              <p class="mt-1 leading-relaxed text-grafite">{{ p.descricao }}</p>
            </li>
          </ul>

          <p class="mt-4 text-sm text-grafite">{{ item.stack.join(", ") }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
const experiencias = [
  {
    periodo: "2021 a 2025",
    cargo: "Desenvolvedor full stack autônomo",
    empresa: "Projetos para clientes",
    descricao:
      "Atendo clientes diretamente: levanto o que precisa ser feito, proponho a solução e entrego o software funcionando.",
    projetos: [
      {
        nome: "Aplicação web em Vue 3",
        periodo: "mar/2024 a abr/2025",
        descricao:
          "Componentes reutilizáveis, estado com Pinia e integração com APIs REST, com foco em desempenho.",
      },
      {
        nome: "Editor de imagens e vídeos",
        periodo: "abr/2024 a jan/2025",
        descricao: "Edição no navegador com Angular, Canvas e Web Workers.",
      },
      {
        nome: "Calculadora de alimentos",
        periodo: "ago/2023 a fev/2024",
        descricao: "Ferramenta nutricional de ponta a ponta, com Vue e Laravel.",
      },
      {
        nome: "Interfaces em Vue e Quasar",
        periodo: "jan/2023 a mar/2024",
        descricao: "Telas responsivas com Pinia e integração com APIs REST.",
      },
      {
        nome: "Instituto Coelho",
        periodo: "nov/2021 a mar/2022",
        descricao:
          "Sistema de cadastro de usuários, consultas e contratos, com autenticação.",
      },
    ],
    stack: ["Vue 3", "Angular", "TypeScript", "Pinia", "RxJS", "Quasar", "Laravel", "MySQL"],
  },
  {
    periodo: "jul/2021 a dez/2022",
    cargo: "Desenvolvedor back-end",
    empresa: "Pactus",
    descricao:
      "Desenhei e desenvolvi APIs REST, otimizei consultas SQL e trabalhei junto ao time de front-end na integração.",
    stack: ["Node.js", "Nest.js", "MySQL"],
  },
  {
    periodo: "dez/2020 a out/2021",
    cargo: "Desenvolvedor full stack",
    empresa: "Atena Agência",
    descricao:
      "Desenvolvi um aplicativo de contratação de serviços, com autenticação via Laravel Sanctum e integração com várias APIs.",
    stack: ["Laravel", "Vue.js", "Sanctum", "MySQL"],
  },
];
</script>
