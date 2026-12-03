<script setup lang="ts">
import { computed, ref } from 'vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faChevronDown,
  faChevronUp,
} from '@fortawesome/free-solid-svg-icons'

import { experiences } from '@/data/experiences'

import ExperienceItem from './ExperienceItem.vue'

const INITIAL_VISIBLE_COUNT = 4

const isExpanded = ref(false)

const visibleExperiences = computed(() =>
  isExpanded.value
    ? experiences
    : experiences.slice(0, INITIAL_VISIBLE_COUNT),
)

const hasAdditionalExperiences =
  experiences.length > INITIAL_VISIBLE_COUNT

function toggleExperiences() {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <div class="flex min-w-0 flex-col items-start gap-8">
    <ol
      id="experience-timeline"
      aria-label="Histórico profissional"
      class="flex w-full flex-col gap-8 border-l border-primary/30 pl-6"
    >
      <li
        v-for="experience in visibleExperiences"
        :key="experience.id"
        class="min-w-0"
      >
        <ExperienceItem :experience="experience" />
      </li>
    </ol>

    <button
      v-if="hasAdditionalExperiences"
      type="button"
      :aria-expanded="isExpanded"
      aria-controls="experience-timeline"
      class="inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-link px-5 py-2.5 text-sm font-semibold text-link transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
      @click="toggleExperiences"
    >
      {{
        isExpanded
          ? 'Mostrar menos'
          : 'Ver toda a trajetória'
      }}

      <FontAwesomeIcon
        :icon="isExpanded ? faChevronUp : faChevronDown"
        aria-hidden="true"
      />
    </button>
  </div>
</template>