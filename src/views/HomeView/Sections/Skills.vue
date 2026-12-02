<script setup lang="ts">
import type { IconDefinition } from '@fortawesome/fontawesome-common-types'

import {
  faGitAlt,
  faJs,
  faVuejs,
  faReact,
  faSass,
  faSwift,
  faAppStoreIos,
  faFigma,
  faHtml5,
  faCss3,
  faBootstrap,
} from '@fortawesome/free-brands-svg-icons'

import Skill from '@/components/Card/Skill.vue'

interface SkillItem {
  id: number
  icon: IconDefinition
  name: string
}

const skills: readonly SkillItem[] = [
  { id: 1, icon: faGitAlt, name: 'Git' },
  { id: 2, icon: faSwift, name: 'Swift' },
  { id: 3, icon: faAppStoreIos, name: 'App Store' },
  { id: 4, icon: faHtml5, name: 'HTML5' },
  { id: 5, icon: faCss3, name: 'CSS3' },
  { id: 6, icon: faJs, name: 'JavaScript' },
  { id: 7, icon: faVuejs, name: 'Vue' },
  { id: 8, icon: faReact, name: 'React' },
  { id: 9, icon: faSass, name: 'Sass' },
  { id: 10, icon: faFigma, name: 'Figma' },
  { id: 11, icon: faBootstrap, name: 'Bootstrap' },
]
</script>

<template>
  <div
    class="grid w-full min-w-0 max-w-[954px]
           grid-cols-2 justify-items-center gap-5
           md:grid-cols-3
           lg:grid-cols-4 lg:gap-x-[70px] lg:gap-y-10"
  >
    <Skill
      v-for="skill in skills"
      :key="skill.id"
      :icon="skill.icon"
      :name="skill.name"
    />
  </div>
</template>