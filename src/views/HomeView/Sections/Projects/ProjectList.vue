<script setup lang="ts">
import { computed, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faChevronDown,
  faChevronUp,
} from '@fortawesome/free-solid-svg-icons'

import { projects } from '@/data/projects'

import ProjectCard from './ProjectCard.vue'

const isExpanded = ref(false)

const featuredProjects = projects.filter(
  (project) => project.featured,
)

const additionalProjects = projects.filter(
  (project) => !project.featured,
)

const hasAdditionalProjects =
  additionalProjects.length > 0

const visibleProjects = computed(() =>
  isExpanded.value
    ? [...featuredProjects, ...additionalProjects]
    : featuredProjects,
)

function toggleProjects(): void {
  isExpanded.value = !isExpanded.value
}
</script>

<template>
  <div class="flex min-w-0 flex-col items-start gap-6">
    <ul
      id="project-list"
      aria-label="Projetos do portfólio"
      class="flex w-full min-w-0 flex-col gap-4"
    >
      <li
        v-for="project in visibleProjects"
        :key="project.id"
        class="min-w-0"
      >
        <ProjectCard :project="project" />
      </li>
    </ul>

    <button
      v-if="hasAdditionalProjects"
      type="button"
      :aria-expanded="isExpanded"
      aria-controls="project-list"
      class="inline-flex min-h-11 items-center
             justify-center gap-3 rounded-full
             border border-link px-5 py-2.5
             text-sm font-semibold text-link
             transition-colors
             hover:bg-primary/10
             focus-visible:outline-2
             focus-visible:outline-offset-4
             focus-visible:outline-primary
             motion-reduce:transition-none"
      @click="toggleProjects"
    >
      {{
        isExpanded
          ? 'Mostrar menos'
          : 'Explorar todos os projetos'
      }}

      <FontAwesomeIcon
        :icon="isExpanded ? faChevronUp : faChevronDown"
        aria-hidden="true"
        class="text-xs"
      />
    </button>
  </div>
</template>
