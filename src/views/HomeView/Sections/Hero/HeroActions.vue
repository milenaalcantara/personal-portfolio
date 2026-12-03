<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import {
  faCode,
  faDownload,
} from '@fortawesome/free-solid-svg-icons'

import SocialLinks from '@/components/ui/SocialLinks.vue'

const resumeUrl =
  `${import.meta.env.BASE_URL}documents/milena-alcantara-curriculo.pdf`
</script>

<template>
  <div class="flex w-full min-w-0 flex-col gap-6">
    <!-- Primary actions -->
    <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <RouterLink
        :to="{ name: 'home', hash: '#projects' }"
        class="hero-action hero-action--primary"
      >
        <FontAwesomeIcon
          :icon="faCode"
          aria-hidden="true"
        />

        Explorar projetos
      </RouterLink>

      <a
        :href="resumeUrl"
        download="Milena-Alcantara-Curriculo.pdf"
        class="hero-action hero-action--secondary"
      >
        <FontAwesomeIcon
          :icon="faDownload"
          aria-hidden="true"
        />

        Meu currículo
      </a>
    </div>

    <!-- Professional social links -->
    <SocialLinks />
  </div>
</template>

<style scoped>
@reference "@/assets/main.css";

.hero-action {
  @apply inline-flex min-h-12 items-center
    justify-center gap-3 rounded-full
    px-6 py-3 text-sm font-semibold
    transition-colors duration-150
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-primary
    motion-reduce:transition-none;
}

.hero-action--primary {
  background: linear-gradient(
    135deg,
    var(--theme-link),
    var(--theme-primary)
  );

  color: var(--theme-on-primary);
}

.hero-action--primary:hover {
  background: var(--theme-link);
}

.hero-action--secondary {
  @apply border border-link text-link
    hover:bg-secondary hover:text-on-secondary;
}
</style>
