<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

import { aboutContent } from '@/data/about'
</script>

<template>
  <div class="flex min-w-0 flex-col items-start gap-5">
    <p class="text-sm font-bold uppercase tracking-[0.2em] text-link">
      {{ aboutContent.eyebrow }}
    </p>

    <h2
      id="about-title"
      class="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
    >
      {{ aboutContent.title }}
    </h2>

    <div class="flex flex-col gap-4">
      <p
        v-for="(paragraph, index) in aboutContent.paragraphs"
        :key="index"
        class="text-base leading-relaxed text-foreground/90"
      >
        {{ paragraph }}
      </p>
    </div>

    <RouterLink
      :to="{ name: 'home', hash: '#experience' }"
      class="group inline-flex min-h-11 items-center gap-3 rounded-sm font-semibold text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      Conheça minha trajetória

      <FontAwesomeIcon
        :icon="faArrowRight"
        aria-hidden="true"
        class="transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
      />
    </RouterLink>
  </div>
</template>