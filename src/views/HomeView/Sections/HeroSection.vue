<script setup lang="ts">
import HeroContent from './Hero/HeroContent.vue'
import HeroPortrait from './Hero/HeroPortrait.vue'
import HeroActions from './Hero/HeroActions.vue'
import ExpertiseBar from './Hero/ExpertiseBar.vue'
</script>

<template>
  <section
    id="home"
    aria-labelledby="hero-title"
    class="w-full scroll-mt-24 bg-background text-foreground"
  >
    <div
      class="mx-auto grid max-w-7xl items-center
             gap-8 px-4 py-12
             sm:px-6 sm:py-16
             md:grid-cols-2
             lg:gap-12 lg:px-12 lg:py-24"
    >
      <div class="flex min-w-0 flex-col items-start gap-6">
        <HeroContent />
        <HeroActions />
      </div>

      <!-- Professional portrait -->
      <div class="flex min-w-0 justify-center">
        <HeroPortrait />
      </div>
    </div>

    <!-- Professional expertise -->
    <div class="pb-8 lg:pb-12">
      <ExpertiseBar />
    </div>
  </section>
</template>
