import { describe, it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'
import BrandLogo from '@/components/ui/BrandLogo.vue'

enableAutoUnmount(afterEach)

describe('BrandLogo', () => {
  it('renders the brand logo', () => {
    const wrapper = mount(BrandLogo)

    expect(wrapper.find('svg').exists()).toBe(true)
  })

  it('provides an accessible image role', () => {
    const wrapper = mount(BrandLogo)

    expect(wrapper.attributes('role')).toBe('img')
  })

  it('provides an accessible brand name', () => {
    const wrapper = mount(BrandLogo)

    expect(wrapper.attributes('aria-label')).toBe(
      'Milena Alcântara',
    )
  })

  it('uses the design system primary color', () => {
    const wrapper = mount(BrandLogo)

    expect(wrapper.classes()).toContain('text-primary')
  })

  it('supports dynamic SVG coloring', () => {
    const wrapper = mount(BrandLogo)

    expect(wrapper.find('svg').html()).toContain('currentColor')
  })
})
