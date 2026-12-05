<template>
  <Navigation />
  <main class="mx-auto max-w-6xl px-5 sm:px-8">
    <Hero />
    <Projects />
    <Experience />
    <About />
    <Contact />
  </main>
  <Footer />
</template>

<script setup lang="ts">
import Navigation from "./components/Navigation.vue";
import Hero from "./components/Hero.vue";
import Projects from "./components/Projects.vue";
import Experience from "./components/Experience.vue";
import About from "./components/About.vue";
import Contact from "./components/Contact.vue";
import Footer from "./components/Footer.vue";
</script>
