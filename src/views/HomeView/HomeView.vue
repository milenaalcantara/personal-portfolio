
<script setup lang="ts">
import HeroSection from './Sections/HeroSection.vue'
import AboutSection from './Sections/AboutSection.vue'
import ExperienceSection from './Sections/ExperienceSection.vue'
import ProjectsSection from './Sections/ProjectsSection.vue'
import SkillsSection from './Sections/SkillsSection.vue'
import ContactSection from './Sections/ContactSection.vue'
</script>

<template>
  <main id="main-content" tabindex="-1">
    <HeroSection />

    <AboutSection />

    <div
      class="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-20 xl:gap-16"
    >
      <ExperienceSection />

      <ProjectsSection />
    </div>

    <SkillsSection />

    <ContactSection />
  </main>
</template>
