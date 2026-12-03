<script setup lang="ts">
import BrandLogo from '@/components/ui/BrandLogo.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="w-full bg-background text-foreground">
    <div
      class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12"
    >
      <div
        class="flex flex-col items-center gap-6 border-t border-foreground/10 py-8 sm:flex-row sm:justify-between"
      >
        <div class="flex items-center gap-3">
          <BrandLogo
            aria-hidden="true"
            class="w-14 shrink-0"
          />

          <div class="flex flex-col">
            <span
              class="font-heading text-sm font-bold leading-tight"
            >
              Milena Alcântara
            </span>

            <span
              lang="en"
              class="text-xs font-medium text-link"
            >
              Software Developer
            </span>
          </div>
        </div>

        <div
          class="flex flex-col gap-1 text-center sm:text-right"
        >
          <p class="text-sm text-foreground/80">
            &copy; {{ currentYear }} Milena Alcântara
          </p>

          <p class="text-xs text-link">
            Desenvolvido com propósito.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
