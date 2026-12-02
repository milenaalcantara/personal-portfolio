<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faMobileScreen,
  faDesktop,
  faLayerGroup,
} from '@fortawesome/free-solid-svg-icons'

import type { IconDefinition } from '@fortawesome/fontawesome-common-types'

interface Expertise {
  id: string
  title: string
  description: string
  icon: IconDefinition
}

const expertiseItems: readonly Expertise[] = [
  {
    id: 'ios',
    title: 'iOS Development',
    description: 'Swift, UIKit, SwiftUI, Clean Architecture',
    icon: faMobileScreen,
  },
  {
    id: 'frontend',
    title: 'Front-end Web',
    description: 'Vue, React, TypeScript, UX/UI',
    icon: faDesktop,
  },
  {
    id: 'generalist',
    title: 'Soluções completas',
    description: 'Do design ao desenvolvimento',
    icon: faLayerGroup,
  },
]
</script>

<template>
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
    <ul
      aria-label="Áreas de atuação"
      class="grid grid-cols-1
             divide-y divide-foreground/10
             rounded-lg border border-foreground/10
             bg-surface/70
             md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      <li
        v-for="item in expertiseItems"
        :key="item.id"
        class="flex min-w-0 items-center
               gap-4 px-6 py-5
               lg:justify-center lg:px-8"
      >
        <FontAwesomeIcon
          :icon="item.icon"
          aria-hidden="true"
          class="shrink-0 text-2xl text-link
                 lg:text-3xl"
        />

        <div class="min-w-0">
          <p class="font-heading font-bold text-foreground">
            {{ item.title }}
          </p>

          <p class="mt-1 text-xs leading-relaxed text-foreground/80">
            {{ item.description }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>