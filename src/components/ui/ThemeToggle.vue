
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faSun,
  faMoon,
  faDesktop,
} from '@fortawesome/free-solid-svg-icons'

import {
  useTheme,
  type ThemePreference,
} from '@/composables/useTheme'

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

interface ThemeOption {
  value: ThemePreference
  label: string
  icon: IconDefinition
}

const { preference, setTheme } = useTheme()

const options: readonly ThemeOption[] = [
  {
    value: 'light',
    label: 'Tema claro',
    icon: faSun,
  },
  {
    value: 'dark',
    label: 'Tema escuro',
    icon: faMoon,
  },
  {
    value: 'system',
    label: 'Tema do sistema',
    icon: faDesktop,
  },
]
</script>

<template>
  <div
    role="group"
    aria-label="Preferência de tema"
    class="inline-flex items-center gap-1 rounded-full bg-surface p-1"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-label="option.label"
      :aria-pressed="preference === option.value"
      :title="option.label"
      :class="[
        'flex size-11 cursor-pointer items-center justify-center rounded-full',
        'transition-colors duration-150',
        'motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'focus-visible:outline-primary',
        preference === option.value
          ? 'bg-primary text-on-primary'
          : 'text-foreground hover:bg-secondary hover:text-on-secondary',
      ]"
      @click="setTheme(option.value)"
    >
      <FontAwesomeIcon
        :icon="option.icon"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
