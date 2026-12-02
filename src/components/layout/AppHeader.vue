
<script setup lang="ts">
import { RouterLink } from 'vue-router'

import BrandLogo from '@/components/ui/BrandLogo.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import DesktopNavigation from './DesktopNavigation.vue'
import MobileNavigation from './MobileNavigation.vue'
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full
           border-b border-foreground/10
           bg-background/95 backdrop-blur-md"
  >
    <div
      class="mx-auto flex min-h-20 max-w-7xl
             items-center justify-between gap-3
             px-4 sm:gap-6 sm:px-6 lg:px-12"
    >
      <RouterLink
        :to="{ name: 'home', hash: '#home' }"
        aria-label="Milena Alcântara — Início"
        class="inline-flex min-w-0 items-center
               gap-2 rounded-sm sm:gap-3
               focus-visible:outline-2
               focus-visible:outline-offset-4
               focus-visible:outline-primary"
      >
        <BrandLogo
          aria-hidden="true"
          class="shrink-0"
        />

        <span class="flex min-w-0 flex-col">
          <span
            class="font-heading text-sm font-bold
                   leading-tight text-foreground
                   sm:text-base"
          >
            Milena Alcântara
          </span>

          <span
            lang="en"
            class="text-xs font-medium
                   leading-tight text-link"
          >
            Software Developer
          </span>
        </span>
      </RouterLink>

      <DesktopNavigation class="hidden lg:block" />

      <div class="hidden shrink-0 items-center lg:flex">
        <ThemeToggle />
      </div>

      <MobileNavigation />
    </div>
  </header>
</template>
