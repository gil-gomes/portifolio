<template>
  <section id="projects" class="py-14 md:py-20">
    <h2 class="text-4xl font-bold tracking-tight md:text-5xl">Trabalhos selecionados</h2>

    <article
      v-for="caso in casos"
      :key="caso.nome"
      class="mt-14 grid gap-6 border-t border-tinta pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12"
    >
      <div>
        <h3 class="text-2xl font-bold tracking-tight md:text-3xl">{{ caso.nome }}</h3>
        <p class="mt-2 text-grafite">{{ caso.contexto }}</p>
        <a
          v-if="caso.link"
          :href="caso.link.url"
          class="mt-4 inline-block font-semibold text-mandacaru underline decoration-2 underline-offset-4 hover:text-mandacaru-escuro"
          >{{ caso.link.label }}</a
        >
      </div>

      <div class="max-w-prose space-y-4 text-lg leading-relaxed">
        <p>{{ caso.problema }}</p>
        <p class="text-grafite">{{ caso.solucao }}</p>
        <p v-if="caso.resultado" class="font-semibold">{{ caso.resultado }}</p>
        <p class="pt-2 text-base text-grafite">
          <span class="font-semibold text-tinta">Stack:</span> {{ caso.stack.join(", ") }}
        </p>
      </div>
    </article>

    <div class="mt-20 border-t border-linha pt-8">
      <h3 class="text-xl font-bold">Outros projetos</h3>
      <ul class="mt-4 divide-y divide-linha">
        <li
          v-for="p in outros"
          :key="p.nome"
          class="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <div>
            <span class="font-semibold">{{ p.nome }}</span>
            {{ " " }}<span class="text-grafite">{{ p.descricao }}</span>
          </div>
          <div class="flex shrink-0 gap-5 text-sm font-semibold">
            <a :href="p.site" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-mandacaru">Abrir site</a>
            <a :href="p.codigo" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-mandacaru">Código</a>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
type Caso = {
  nome: string;
  contexto: string;
  problema: string;
  solucao: string;
  // Um número concreto (tempo, usuários, desempenho) pesa mais que qualquer adjetivo.
  resultado?: string;
  stack: string[];
  link?: { url: string; label: string };
};

const casos: Caso[] = [
  {
    nome: "Editor de imagens e vídeos",
    contexto: "Freelance, abr/2024 a jan/2025",
    problema:
      "O cliente precisava editar imagens e vídeos direto no navegador, sem que a interface travasse enquanto o conteúdo era processado.",
    solucao:
      "Desenvolvi o front-end em Angular com renderização em Canvas. O processamento pesado roda em Web Workers, fora da thread principal, e os fluxos de edição são coordenados com RxJS.",
    stack: ["Angular", "TypeScript", "RxJS", "Canvas", "Web Workers"],
  },
  {
    nome: "Creator Studio",
    contexto: "Projeto pessoal, em uso",
    problema:
      "Produzir conteúdo para o YouTube envolvia várias ferramentas soltas para vídeo, cortes, carrosséis, narração e publicação.",
    solucao:
      "Criei uma suíte que roda no meu computador e gera vídeos com motion graphics, cortes, carrosséis, e-books e narração. Ela lê as métricas do canal e publica os vídeos aprovados no YouTube com login do Google (OAuth).",
    stack: ["Google OAuth", "YouTube Data API", "YouTube Analytics API"],
    link: { url: "/creator-studio", label: "Sobre o Creator Studio" },
  },
  {
    nome: "Calculadora de alimentos",
    contexto: "Freelance, ago/2023 a fev/2024",
    problema:
      "Uma ferramenta nutricional que precisava sair do zero: interface, regras de cálculo e dados de APIs externas.",
    solucao:
      "Fiz o projeto de ponta a ponta, do desenho da interface à API. Front-end em Vue com Pinia, back-end em Laravel e componentes reaproveitados entre as telas.",
    stack: ["Vue", "Pinia", "Laravel", "APIs REST"],
  },
];

const outros = [
  {
    nome: "Conversor de moedas",
    descricao: "com cotação em tempo real pela API exchangerate.host.",
    site: "https://conversionmoney.netlify.app/",
    codigo: "https://github.com/gil-gomes/conversor-de-moedas",
  },
  {
    nome: "Site de casamento",
    descricao: "com lista de presentes e dados sincronizados no Firebase.",
    site: "https://emilly-gil-anderson.netlify.app/#/",
    codigo: "https://github.com/gil-gomes/site-casamento",
  },
];
</script>
