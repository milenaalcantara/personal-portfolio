<script setup lang="ts">
import ExperienceTimeline from './Experience/ExperienceTimeline.vue'
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-title"
    class="flex w-full min-w-0 flex-col
           gap-8 scroll-mt-24
           bg-background text-foreground"
  >
    <div class="flex flex-col gap-3">
      <p
        class="text-sm font-semibold uppercase
               tracking-widest text-link"
      >
        Trajetória profissional
      </p>

      <h2
        id="experience-title"
        class="font-heading text-3xl font-bold
               tracking-tight sm:text-4xl"
      >
        Experiência
      </h2>
    </div>

    <ExperienceTimeline />
  </section>
</template>
