<script setup lang="ts">
import ProjectList from './Projects/ProjectList.vue'
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-title"
    class="flex w-full min-w-0 flex-col
           gap-8 scroll-mt-24
           bg-background text-foreground"
  >
    <div class="flex flex-col gap-3">
      <p
        class="text-sm font-semibold uppercase
               tracking-widest text-link"
      >
        Portfólio
      </p>

      <h2
        id="projects-title"
        class="font-heading text-3xl font-bold
               tracking-tight sm:text-4xl"
      >
        Projetos
      </h2>
    </div>

    <ProjectList />
  </section>
</template>
