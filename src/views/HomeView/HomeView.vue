<script setup lang="ts">
import { type Component } from 'vue'
import { CardMode } from '@/models/card'

import Section from '@/components/Card/Section.vue'
import Skills from './Sections/Skills.vue'
import AboutSection from './Sections/AboutSection.vue'
import ExperienceSection from './Sections/ExperienceSection.vue'
import Projects from './Sections/Projects.vue'
import HeroSection from './Sections/HeroSection.vue'

interface HomeSection {
  id: string
  firstTitle: string
  lastTitle: string
  mode: CardMode
  content: Component
}

const sections: readonly HomeSection[] = [
  {
    id: 'skills',
    firstTitle: 'Minhas',
    lastTitle: 'Skills',
    mode: CardMode.DARK,
    content: Skills,
  },
  {
    id: 'projects',
    firstTitle: 'Meus',
    lastTitle: 'Projetos',
    mode: CardMode.DARK,
    content: Projects,
  },
]
</script>

<template>
  <main id="main-content" tabindex="-1">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <Section
      v-for="section in sections"
      :id="section.id"
      :key="section.id"
      :mode="section.mode"
      class="scroll-mt-24"
    >
      <template v-if="section.firstTitle" #title>
        <h2
          class="font-normal tracking-[-0.96px]
                 leading-[56px] text-5xl text-center
                 capitalize mb-[60px]"
        >
          {{ section.firstTitle }}
          <b>{{ section.lastTitle }}</b>
        </h2>
      </template>

      <template #content>
        <component :is="section.content" />
      </template>
    </Section>
  </main>
</template>
