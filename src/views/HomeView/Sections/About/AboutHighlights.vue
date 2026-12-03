<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import { aboutContent } from '@/data/about'
</script>

<template>
  <ul
    aria-label="Destaques profissionais"
    class="grid w-full grid-cols-1 gap-4 min-[375px]:grid-cols-2"
  >
    <li
      v-for="highlight in aboutContent.highlights"
      :key="highlight.id"
      class="flex min-w-0 flex-col items-start gap-3 rounded-lg border border-foreground/10 bg-surface p-5 sm:p-6"
    >
      <div
        class="flex size-11 items-center justify-center rounded-md bg-primary/10 text-link"
      >
        <FontAwesomeIcon
          :icon="highlight.icon"
          aria-hidden="true"
          class="text-xl"
        />
      </div>

      <p class="font-heading text-xl font-bold tracking-tight sm:text-2xl">
        {{ highlight.title }}
      </p>

      <p class="text-sm leading-relaxed text-foreground/80">
        {{ highlight.description }}
      </p>
    </li>
  </ul>
</template>