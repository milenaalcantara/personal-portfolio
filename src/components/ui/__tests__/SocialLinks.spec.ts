import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SocialLinks from '@/components/ui/SocialLinks.vue'

describe('SocialLinks', () => {
  describe('Rendering', () => {
    it('renders an accessible professional links list', () => {
      const wrapper = mount(SocialLinks)

      expect(
        wrapper.find(
          'ul[aria-label="Redes profissionais e contato"]',
        ).exists(),
      ).toBe(true)
    })

    it('renders exactly three professional links', () => {
      const wrapper = mount(SocialLinks)

      expect(wrapper.findAll('a')).toHaveLength(3)
    })

    it('renders each link inside a list item', () => {
      const wrapper = mount(SocialLinks)

      expect(wrapper.findAll('li > a')).toHaveLength(3)
    })

    it('renders an icon for every professional link', () => {
      const wrapper = mount(SocialLinks)

      expect(wrapper.findAll('a svg')).toHaveLength(3)
    })
  })

  describe('Professional links', () => {
    it('renders the correct LinkedIn link', () => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        'a[aria-label="LinkedIn (nova aba)"]',
      )

      expect(link.attributes('href')).toBe(
        'https://www.linkedin.com/in/milimaalc/',
      )
    })

    it('renders the correct GitHub link', () => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        'a[aria-label="GitHub (nova aba)"]',
      )

      expect(link.attributes('href')).toBe(
        'https://github.com/milenaalcantara',
      )
    })

    it('renders the correct email contact link', () => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        'a[aria-label="Enviar e-mail"]',
      )

      expect(link.attributes('href')).toBe(
        'mailto:milimaalc.dev@gmail.com',
      )
    })
  })

  describe('Security and navigation', () => {
    it.each([
      'LinkedIn (nova aba)',
      'GitHub (nova aba)',
    ])('opens %s securely in a new tab', (label) => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        `a[aria-label="${label}"]`,
      )

      expect(link.attributes('target')).toBe('_blank')

      const rel = link.attributes('rel')?.split(/\s+/)

      expect(rel).toContain('noopener')
      expect(rel).toContain('noreferrer')
    })

    it('does not open the email link in a new tab', () => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        'a[aria-label="Enviar e-mail"]',
      )

      expect(link.attributes('target')).toBeUndefined()
    })

    it('does not apply external security attributes to email', () => {
      const wrapper = mount(SocialLinks)

      const link = wrapper.get(
        'a[aria-label="Enviar e-mail"]',
      )

      expect(link.attributes('rel')).toBeUndefined()
    })
  })

  describe('Accessibility', () => {
    it('provides an accessible label for every link', () => {
      const wrapper = mount(SocialLinks)

      wrapper.findAll('a').forEach((link) => {
        expect(link.attributes('aria-label')).toBeTruthy()
      })
    })

    it('hides decorative icons from assistive technologies', () => {
      const wrapper = mount(SocialLinks)

      wrapper.findAll('svg').forEach((icon) => {
        expect(icon.attributes('aria-hidden')).toBe('true')
      })
    })
  })

  describe('Visual variants', () => {
    it('uses the default variant when none is provided', () => {
      const wrapper = mount(SocialLinks)

      expect(
        wrapper.findAll('a.social-link--default'),
      ).toHaveLength(3)
    })

    it.each([
      'default',
      'inverse',
      'minimal',
    ] as const)('renders the %s variant', (variant) => {
      const wrapper = mount(SocialLinks, {
        props: { variant },
      })

      expect(
        wrapper.findAll(`a.social-link--${variant}`),
      ).toHaveLength(3)
    })

    it('updates the visual variant reactively', async () => {
      const wrapper = mount(SocialLinks)

      await wrapper.setProps({
        variant: 'inverse',
      })

      expect(
        wrapper.findAll('a.social-link--inverse'),
      ).toHaveLength(3)

      expect(
        wrapper.findAll('a.social-link--default'),
      ).toHaveLength(0)
    })

    it.each([
      'default',
      'inverse',
      'minimal',
    ] as const)(
      'preserves professional links in the %s variant',
      (variant) => {
        const wrapper = mount(SocialLinks, {
          props: { variant },
        })

        const urls = wrapper.findAll('a').map(
          (link) => link.attributes('href'),
        )

        expect(urls).toEqual([
          'https://www.linkedin.com/in/milimaalc/',
          'https://github.com/milenaalcantara',
          'mailto:milimaalc.dev@gmail.com',
        ])
      },
    )
  })
})
