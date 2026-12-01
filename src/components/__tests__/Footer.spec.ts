
import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Footer from '@/components/Footer.vue'

describe('Footer', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([2026, 2027, 2030])(
    'should display the current year (%i)',
    (year) => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date(year, 5, 15))

      const wrapper = mount(Footer)

      expect(wrapper.get('footer').text()).toContain(
        String(year)
      )
    }
  )
})
