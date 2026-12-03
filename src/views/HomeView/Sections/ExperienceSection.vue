<script setup lang="ts">
import ExperienceTimeline from './Experience/ExperienceTimeline.vue'
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-title"
    class="w-full scroll-mt-24 bg-background text-foreground"
  >
    <div
      class="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20"
    >
      <div class="flex flex-col items-start gap-3">
        <p
          class="text-sm font-bold uppercase tracking-[0.2em] text-link"
        >
          Trajetória profissional
        </p>

        <h2
          id="experience-title"
          class="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Experiência
        </h2>
      </div>

      <ExperienceTimeline />
    </div>
  </section>
</template>
