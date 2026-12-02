<script setup lang="ts">
import { RouterView } from 'vue-router'

import AppHeader from '@/components/layout/AppHeader.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <a
    href="#main-content"
    class="fixed top-4 left-4 z-[100]
          -translate-y-[200%]
          rounded-md bg-primary px-4 py-3
          font-semibold text-on-primary
          focus:translate-y-0
          focus:outline-2
          focus:outline-offset-4
          focus:outline-primary"
  >
    Pular para o conteúdo principal
  </a>

  <AppHeader />

  <RouterView />

  <Footer />
</template>
