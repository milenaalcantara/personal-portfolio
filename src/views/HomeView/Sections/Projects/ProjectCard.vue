<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faArrowUpRightFromSquare,
  faCode,
} from '@fortawesome/free-solid-svg-icons'

import type {
  Project,
  ProjectCategory,
  ProjectContext,
  ProjectLinkType,
} from '@/models/project'

defineProps<{
  project: Project
}>()

const categoryLabels: Record<ProjectCategory, string> = {
  ios: 'iOS & Mobile',
  frontend: 'Front-end Web',
  multiplatform: 'Mobile & Web',
}

const contextLabels: Record<ProjectContext, string> = {
  personal: 'Pessoal',
  professional: 'Profissional',
  academic: 'Acadêmico',
}

const linkLabels: Record<ProjectLinkType, string> = {
  github: 'Ver código',
  website: 'Acessar projeto',
  'app-store': 'Ver na App Store',
}
</script>

<template>
  <article
    :aria-labelledby="`project-title-${project.id}`"
    class="@container flex min-w-0 flex-col gap-3
           rounded-lg border border-foreground/10
           bg-surface p-4
           transition-colors duration-200
           hover:border-primary/40
           motion-reduce:transition-none"
  >
    <div
      class="grid min-w-0 items-start gap-3
             @min-[420px]:grid-cols-[112px_minmax(0,1fr)]"
    >
      <div
        class="flex aspect-[4/3] w-full min-w-0
               items-center justify-center overflow-hidden
               rounded-md bg-primary/10
               @min-[420px]:aspect-square"
      >
        <img
          v-if="project.image"
          :src="project.image.src"
          :alt="project.image.alt"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-contain p-2"
        />

        <FontAwesomeIcon
          v-else
          :icon="faCode"
          aria-hidden="true"
          class="text-3xl text-link"
        />
      </div>

      <div class="flex min-w-0 flex-col gap-1.5">
        <p class="text-xs font-semibold text-link">
          {{ categoryLabels[project.category] }}
          <span aria-hidden="true"> · </span>
          {{ contextLabels[project.context] }}
        </p>

        <h3
          :id="`project-title-${project.id}`"
          class="font-heading text-xl font-bold
                 tracking-tight text-foreground"
        >
          {{ project.title }}
        </h3>

        <p
          class="text-sm leading-relaxed
                 text-foreground/90"
        >
          {{ project.description }}
        </p>

        <p
          class="text-sm leading-relaxed
                 text-foreground/80"
        >
          {{ project.contribution }}
        </p>
      </div>
    </div>

    <ul
      :aria-label="`Tecnologias do projeto ${project.title}`"
      class="flex flex-wrap gap-1.5"
    >
      <li
        v-for="technology in project.technologies"
        :key="technology"
        class="rounded-full bg-primary/10
               px-2.5 py-1 text-xs
               font-medium text-link"
      >
        {{ technology }}
      </li>
    </ul>

    <div
      v-if="project.links.length"
      class="flex flex-wrap items-center gap-x-4 gap-y-2"
    >
      <a
        v-for="link in project.links"
        :key="link.url"
        :href="link.url"
        :aria-label="`${linkLabels[link.type]} — ${project.title} (nova aba)`"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-11 items-center gap-1.5
               rounded-sm text-sm font-semibold
               text-link hover:underline
               focus-visible:outline-2
               focus-visible:outline-offset-4
               focus-visible:outline-primary"
      >
        {{ linkLabels[link.type] }}

        <FontAwesomeIcon
          :icon="faArrowUpRightFromSquare"
          aria-hidden="true"
          class="text-xs"
        />
      </a>
    </div>
  </article>
</template>