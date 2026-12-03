<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import type { SkillGroup } from '@/models/skill'

defineProps<{
  group: SkillGroup
}>()
</script>

<template>
  <article
    :aria-labelledby="`skill-group-title-${group.id}`"
    class="flex h-full min-w-0 flex-col gap-4
           rounded-lg border border-foreground/10
           bg-surface p-5
           transition-colors duration-200
           hover:border-primary/40
           motion-reduce:transition-none
           sm:p-6"
  >
    <div
      class="flex size-12 shrink-0 items-center
             justify-center rounded-md
             bg-primary/10 text-link"
    >
      <FontAwesomeIcon
        :icon="group.icon"
        aria-hidden="true"
        class="text-xl"
      />
    </div>

    <div class="flex min-w-0 flex-col gap-2">
      <h3
        :id="`skill-group-title-${group.id}`"
        class="font-heading text-xl font-bold
               tracking-tight text-foreground"
      >
        {{ group.title }}
      </h3>

      <p
        class="text-sm leading-relaxed
               text-foreground/80"
      >
        {{ group.description }}
      </p>
    </div>

    <ul
      :aria-label="`Competências em ${group.title}`"
      class="flex min-w-0 flex-wrap gap-2"
    >
      <li
        v-for="skill in group.skills"
        :key="skill.id"
        class="max-w-full wrap-break-word
               rounded-full bg-primary/10
               px-3 py-1.5 text-xs
               font-medium text-link"
      >
        {{ skill.name }}
      </li>
    </ul>
  </article>
</template>
