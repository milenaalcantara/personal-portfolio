<script setup lang="ts">
import type { Experience } from '@/models/experience'

import { formatExperiencePeriod } from '@/utils/formatExperiencePeriod'

defineProps<{
  experience: Experience
}>()
</script>

<template>
  <article class="relative flex min-w-0 flex-col gap-3">
    <div
      class="absolute -left-[29px] top-1.5 size-3 rounded-full border-2 border-primary bg-background"
      aria-hidden="true"
    />

    <p class="text-sm font-semibold text-link">
      {{ formatExperiencePeriod(experience.period) }}
    </p>

    <div class="flex flex-col gap-1">
      <h3 class="font-heading text-xl font-bold tracking-tight">
        {{ experience.role }}
      </h3>

      <p class="text-sm font-semibold text-foreground/90">
        {{ experience.company }}
      </p>
    </div>

    <p class="text-sm leading-relaxed text-foreground/80">
      {{ experience.description }}
    </p>

    <ul
      aria-label="Tecnologias e competências"
      class="flex flex-wrap gap-2"
    >
      <li
        v-for="technology in experience.technologies"
        :key="technology"
        class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-link"
      >
        {{ technology }}
      </li>
    </ul>
  </article>
</template>