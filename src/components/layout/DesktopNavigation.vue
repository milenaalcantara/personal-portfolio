<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { navigationItems } from '@/config/navigation'
</script>

<template>
  <nav aria-label="Navegação principal">
    <ul class="flex items-center gap-8">
      <li
        v-for="item in navigationItems"
        :key="item.id"
      >
        <RouterLink
          :to="{ name: 'home', hash: item.href }"
          class="rounded-sm text-sm font-semibold
                 text-foreground transition-colors
                 duration-150 hover:text-link
                 focus-visible:outline-2
                 focus-visible:outline-offset-4
                 focus-visible:outline-primary
                 motion-reduce:transition-none"
        >
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>