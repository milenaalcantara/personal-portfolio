
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest'

import { ref } from 'vue'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import ThemeToggle from '../ThemeToggle.vue'
import type { ThemePreference } from '@/composables/useTheme'

const { setTheme } = vi.hoisted(() => ({
  setTheme: vi.fn(),
}))

const preference = ref<ThemePreference>('system')

vi.mock('@/composables/useTheme', () => ({
  useTheme: () => ({
    preference,
    setTheme,
  }),
}))

enableAutoUnmount(afterEach)

describe('ThemeToggle', () => {
  beforeEach(() => {
    preference.value = 'system'
    setTheme.mockClear()
  })

  it('should render three theme options', () => {
    const wrapper = mount(ThemeToggle)

    expect(wrapper.findAll('button')).toHaveLength(3)
  })

  it('should provide an accessible group label', () => {
    const wrapper = mount(ThemeToggle)

    expect(
      wrapper.get('[role="group"]').attributes('aria-label')
    ).toBe('Preferência de tema')
  })

  it.each([
    ['light', 'Tema claro'],
    ['dark', 'Tema escuro'],
    ['system', 'Tema do sistema'],
  ] as const)(
    'should select the %s theme when clicked',
    async (value, label) => {
      const wrapper = mount(ThemeToggle)

      await wrapper
        .get(`button[aria-label="${label}"]`)
        .trigger('click')

      expect(setTheme).toHaveBeenCalledTimes(1)
      expect(setTheme).toHaveBeenCalledWith(value)
    },
  )

  it.each([
    ['light', 'Tema claro'],
    ['dark', 'Tema escuro'],
    ['system', 'Tema do sistema'],
  ] as const)(
    'should indicate the selected preference (%s)',
    (value, label) => {
      preference.value = value

      const wrapper = mount(ThemeToggle)

      const selected = wrapper.findAll(
        'button[aria-pressed="true"]'
      )

      expect(selected).toHaveLength(1)
      expect(selected[0]?.attributes('aria-label')).toBe(label)
    },
  )

  it('should react to preference changes', async () => {
    const wrapper = mount(ThemeToggle)

    preference.value = 'dark'

    await wrapper.vm.$nextTick()

    expect(
      wrapper.get('button[aria-label="Tema escuro"]')
        .attributes('aria-pressed')
    ).toBe('true')

    expect(
      wrapper.get('button[aria-label="Tema do sistema"]')
        .attributes('aria-pressed')
    ).toBe('false')
  })
})
