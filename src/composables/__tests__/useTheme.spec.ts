
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest'

const STORAGE_KEY = 'portfolio-theme'

function mockSystemTheme(isDark: boolean) {
  const mediaQuery = {
    matches: isDark,
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }

  vi.stubGlobal('matchMedia', vi.fn(() => mediaQuery))

  return mediaQuery
}

async function createTheme() {
  const { useTheme } = await import('../useTheme')

  return useTheme()
}

describe('useTheme', () => {
  beforeEach(() => {
    vi.resetModules()

    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')

    mockSystemTheme(false)
  })

  
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()

    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('should use system preference by default', async () => {
    const theme = await createTheme()

    theme.initializeTheme()

    expect(theme.preference.value).toBe('system')
    expect(theme.resolvedTheme.value).toBe('light')
  })

  it.each(['light', 'dark'] as const)(
    'should detect the system theme (%s)',
    async (expectedTheme) => {
      mockSystemTheme(expectedTheme === 'dark')

      const theme = await createTheme()

      theme.initializeTheme()

      expect(theme.resolvedTheme.value).toBe(expectedTheme)

      expect(document.documentElement.dataset.theme)
        .toBe(expectedTheme)
    },
  )

  it.each(['light', 'dark'] as const)(
    'should restore the stored preference (%s)',
    async (storedTheme) => {
      localStorage.setItem(STORAGE_KEY, storedTheme)

      const theme = await createTheme()

      theme.initializeTheme()

      expect(theme.preference.value).toBe(storedTheme)
      expect(theme.resolvedTheme.value).toBe(storedTheme)
    },
  )

  it('should ignore an invalid stored preference', async () => {
    localStorage.setItem(STORAGE_KEY, 'invalid')

    const theme = await createTheme()

    theme.initializeTheme()

    expect(theme.preference.value).toBe('system')
  })

  it('should persist and apply a manual preference', async () => {
    const theme = await createTheme()

    theme.setTheme('dark')

    expect(theme.preference.value).toBe('dark')
    expect(theme.resolvedTheme.value).toBe('dark')

    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark')

    expect(document.documentElement.dataset.theme)
      .toBe('dark')
  })

  it('should share state between composable instances', async () => {
    const first = await createTheme()
    const second = await createTheme()

    first.setTheme('dark')

    expect(second.preference.value).toBe('dark')
    expect(second.resolvedTheme.value).toBe('dark')
  })

  it('should initialize only once', async () => {
    const mediaQuery = mockSystemTheme(false)

    const theme = await createTheme()

    theme.initializeTheme()
    theme.initializeTheme()

    expect(mediaQuery.addEventListener)
      .toHaveBeenCalledTimes(1)
  })

  it('should follow system theme changes', async () => {
    const mediaQuery = mockSystemTheme(false)
    const theme = await createTheme()

    theme.initializeTheme()

    const listener = mediaQuery.addEventListener.mock.calls[0][1]

    listener({ matches: true })

    expect(theme.preference.value).toBe('system')
    expect(theme.resolvedTheme.value).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')

    listener({ matches: false })

    expect(theme.resolvedTheme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('should preserve manual preference when system changes', async () => {
    const mediaQuery = mockSystemTheme(false)
    const theme = await createTheme()

    theme.setTheme('light')

    const listener = mediaQuery.addEventListener.mock.calls[0][1]

    listener({ matches: true })

    expect(theme.preference.value).toBe('light')
    expect(theme.resolvedTheme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')

    theme.setTheme('system')

    expect(theme.resolvedTheme.value).toBe('dark')
  })

  it('should initialize when storage reading fails', async () => {
    vi.spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('Storage unavailable')
      })

    const theme = await createTheme()

    theme.initializeTheme()

    expect(theme.preference.value).toBe('system')
    expect(theme.resolvedTheme.value).toBe('light')
  })

  it('should apply theme when storage writing fails', async () => {
    vi.spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Storage unavailable')
      })

    const theme = await createTheme()

    theme.setTheme('dark')

    expect(theme.preference.value).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

})
