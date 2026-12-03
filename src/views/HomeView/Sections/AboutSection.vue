<script setup lang="ts">
import AboutContent from './About/AboutContent.vue'
import AboutHighlights from './About/AboutHighlights.vue'
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-title"
    class="w-full scroll-mt-24 bg-background text-foreground"
  >
    <div
      class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20"
    >
      <AboutContent />
      <AboutHighlights />
    </div>
  </section>
</template>