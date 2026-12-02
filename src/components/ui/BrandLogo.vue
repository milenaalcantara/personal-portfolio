<script setup lang="ts">
import monogram from '@/assets/brand/monogram.svg?raw'
</script>

<template>
  <span
    role="img"
    aria-label="Milena Alcântara"
    class="inline-flex h-10 w-auto shrink-0 text-primary [&>svg]:h-full [&>svg]:w-auto"
    v-html="monogram"
  />
</template>