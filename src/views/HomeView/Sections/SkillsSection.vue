<script setup lang="ts">
import { skillGroups } from '@/data/skills'

import SkillGroup from './Skills/SkillGroup.vue'
</script>

<template>
  <section
    id="skills"
    aria-labelledby="skills-title"
    class="w-full min-w-0 scroll-mt-24
           bg-background text-foreground"
  >
    <div
      class="mx-auto flex max-w-7xl flex-col
             gap-8 px-4 py-12
             sm:px-6 sm:py-16
             lg:px-12 lg:py-20"
    >
      <div class="flex max-w-2xl flex-col gap-3">
        <p
          class="text-sm font-semibold uppercase
                 tracking-widest text-link"
        >
          Conhecimentos técnicos
        </p>

        <h2
          id="skills-title"
          class="font-heading text-3xl font-bold
                 tracking-tight sm:text-4xl"
        >
          Competências
        </h2>

        <p
          class="text-base leading-relaxed
                 text-foreground/80"
        >
          Tecnologias e práticas que utilizo para
          construir soluções digitais de qualidade.
        </p>
      </div>

      <ul
        aria-label="Áreas de competências técnicas"
        class="grid min-w-0 grid-cols-1
               gap-4 md:grid-cols-2
               lg:grid-cols-3 lg:gap-6"
      >
        <li
          v-for="group in skillGroups"
          :key="group.id"
          class="min-w-0"
        >
          <SkillGroup :group="group" />
        </li>
      </ul>
    </div>
  </section>
</template>
