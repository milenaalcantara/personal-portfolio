<script setup lang="ts">
import {
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  watch,
} from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBars,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'

import { navigationItems } from '@/config/navigation'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

const route = useRoute()

const isOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function toggleMenu(): void {
  isOpen.value = !isOpen.value
}

function closeMenu(): void {
  isOpen.value = false
}

async function handleEscape(): Promise<void> {
  if (!isOpen.value) return

  closeMenu()

  await nextTick()
  menuButton.value?.focus()
}

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)'

let desktopMediaQuery: MediaQueryList | undefined

function handleBreakpointChange(
  event: MediaQueryListEvent,
): void {
  if (event.matches) {
    closeMenu()
  }
}

onMounted(() => {
  desktopMediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)

  desktopMediaQuery.addEventListener(
    'change',
    handleBreakpointChange,
  )
})

onUnmounted(() => {
  desktopMediaQuery?.removeEventListener(
    'change',
    handleBreakpointChange,
  )
})

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <div
    class="lg:hidden"
    @keydown.esc="handleEscape"
  >
    <button
      ref="menuButton"
      type="button"
      :aria-label="isOpen ? 'Fechar menu' : 'Abrir menu'"
      :aria-expanded="isOpen"
      aria-controls="mobile-navigation"
      class="flex size-11 cursor-pointer items-center
             justify-center rounded-md text-foreground
             hover:bg-secondary hover:text-on-secondary
             focus-visible:outline-2
             focus-visible:outline-offset-2
             focus-visible:outline-primary"
      @click="toggleMenu"
    >
      <FontAwesomeIcon
        :icon="isOpen ? faXmark : faBars"
        aria-hidden="true"
        class="text-xl"
      />
    </button>

    <div
      v-show="isOpen"
      id="mobile-navigation"
      class="absolute inset-x-0 top-full
             max-h-[calc(100dvh-5rem)] overflow-y-auto
             border-b border-foreground/10
             bg-background px-4 py-6 shadow-lg"
    >
      <nav aria-label="Navegação mobile">
        <ul class="flex flex-col gap-2">
          <li
            v-for="item in navigationItems"
            :key="item.id"
          >
            <RouterLink
              :to="{ name: 'home', hash: item.href }"
              class="block rounded-md px-4 py-3
                     font-semibold text-foreground
                     hover:bg-secondary
                     hover:text-on-secondary
                     focus-visible:outline-2
                     focus-visible:outline-primary"
              @click="closeMenu"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div
        class="mt-4 flex flex-wrap items-center
               justify-between gap-3
               border-t border-foreground/10 pt-4"
      >
        <span class="text-sm font-semibold">
          Aparência
        </span>

        <ThemeToggle />
      </div>
    </div>
  </div>
</template>