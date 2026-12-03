import {
  describe,
  it,
  expect,
  vi,
  afterEach,
} from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import Footer from '@/components/Footer.vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'

enableAutoUnmount(afterEach)

describe('Footer', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  function mountFooter() {
    return mount(Footer)
  }

  describe('Semantic structure', () => {
    it('renders a semantic footer element', () => {
      const wrapper = mountFooter()

      expect(wrapper.findAll('footer')).toHaveLength(1)
    })

    it('does not introduce additional page headings', () => {
      const wrapper = mountFooter()

      expect(
        wrapper.findAll('h1, h2, h3, h4, h5, h6'),
      ).toHaveLength(0)
    })
  })

  describe('Brand identity', () => {
    it('renders the reusable brand logo', () => {
      const wrapper = mountFooter()

      expect(
        wrapper.findAllComponents(BrandLogo),
      ).toHaveLength(1)
    })

    it('hides the redundant brand logo from assistive technologies', () => {
      const wrapper = mountFooter()

      expect(
        wrapper
          .getComponent(BrandLogo)
          .attributes('aria-hidden'),
      ).toBe('true')
    })

    it('renders the professional name', () => {
      const wrapper = mountFooter()

      expect(wrapper.text()).toContain(
        'Milena Alcântara',
      )
    })

    it('renders the professional title', () => {
      const wrapper = mountFooter()

      expect(wrapper.text()).toContain(
        'Software Developer',
      )
    })

    it('identifies the language of the professional title', () => {
      const wrapper = mountFooter()

      expect(wrapper.get('[lang="en"]').text())
        .toBe('Software Developer')
    })

    it('renders the brand closing message', () => {
      const wrapper = mountFooter()

      expect(wrapper.text()).toContain(
        'Desenvolvido com propósito.',
      )
    })
  })

  describe('Copyright', () => {
    it.each([2026, 2027, 2030])(
      'should display the current year (%i)',
      (year) => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(year, 5, 15))

        const wrapper = mountFooter()

        expect(wrapper.get('footer').text()).toContain(
          `© ${year} Milena Alcântara`,
        )
      },
    )
  })
})
