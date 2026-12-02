
import { computed, readonly, ref } from 'vue'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'
const MEDIA_QUERY = '(prefers-color-scheme: dark)'

const preference = ref<ThemePreference>('system')
const systemTheme = ref<ResolvedTheme>('light')

let mediaQuery: MediaQueryList | undefined
let initialized = false

const resolvedTheme = computed<ResolvedTheme>(() => {
  return preference.value === 'system'
    ? systemTheme.value
    : preference.value
})

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

function applyTheme(): void {
  document.documentElement.dataset.theme = resolvedTheme.value
}

function handleSystemThemeChange(event: MediaQueryListEvent): void {
  systemTheme.value = event.matches ? 'dark' : 'light'

  applyTheme()
}

function initializeTheme(): void {
  if (initialized || typeof window === 'undefined') return

  mediaQuery = window.matchMedia(MEDIA_QUERY)

  systemTheme.value = mediaQuery.matches ? 'dark' : 'light'

  try {
    const storedPreference = window.localStorage.getItem(STORAGE_KEY)

    if (isThemePreference(storedPreference)) {
      preference.value = storedPreference
    }
  } catch {
    // Keep the default preference if storage is unavailable.
  }

  mediaQuery.addEventListener('change', handleSystemThemeChange)

  applyTheme()

  initialized = true
}

function setTheme(value: ThemePreference): void {
  initializeTheme()

  preference.value = value

  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // The theme remains available for the current session.
  }

  applyTheme()
}

export function useTheme() {
  return {
    preference: readonly(preference),
    resolvedTheme,
    initializeTheme,
    setTheme,
  }
}
