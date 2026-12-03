import {
  describe,
  it,
  expect,
  afterEach,
} from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import ContactContent from '../ContactContent.vue'
import SocialLinks from '@/components/ui/SocialLinks.vue'

enableAutoUnmount(afterEach)

describe('ContactContent', () => {
  function mountContent() {
    return mount(ContactContent)
  }

  describe('Content', () => {
    it('renders the contact eyebrow', () => {
      const wrapper = mountContent()

      expect(wrapper.text()).toContain(
        'Vamos conversar?',
      )
    })

    it('renders the contact heading', () => {
      const wrapper = mountContent()

      expect(wrapper.get('h2').text()).toBe(
        'Vamos construir algo juntos.',
      )
    })

    it('provides an identifier for the contact heading', () => {
      const wrapper = mountContent()

      expect(wrapper.get('h2').attributes('id'))
        .toBe('contact-title')
    })

    it('renders the contact description', () => {
      const wrapper = mountContent()

      expect(wrapper.text()).toContain(
        'Aberta a novas oportunidades, projetos e conexões profissionais.',
      )
    })
  })

  describe('Contact action', () => {
    it('renders the primary contact action', () => {
      const wrapper = mountContent()

      expect(wrapper.get('a.contact-action').text())
        .toBe('Entre em contato')
    })

    it('points to the correct professional email', () => {
      const wrapper = mountContent()

      expect(
        wrapper.get('a.contact-action').attributes('href'),
      ).toBe('mailto:milimaalc.dev@gmail.com')
    })

    it('provides an accessible label for the contact action', () => {
      const wrapper = mountContent()

      expect(
        wrapper
          .get('a.contact-action')
          .attributes('aria-label'),
      ).toBe('Entre em contato por e-mail')
    })

    it('does not open the email action in a new tab', () => {
      const wrapper = mountContent()

      expect(
        wrapper
          .get('a.contact-action')
          .attributes('target'),
      ).toBeUndefined()
    })

    it('renders a decorative icon for the contact action', () => {
      const wrapper = mountContent()

      const icons = wrapper.findAll(
        'a.contact-action svg',
      )

      expect(icons).toHaveLength(1)

      expect(icons[0]!.attributes('aria-hidden'))
        .toBe('true')
    })
  })

  describe('Professional links integration', () => {
    it('renders the reusable social links component', () => {
      const wrapper = mountContent()

      expect(
        wrapper.findAllComponents(SocialLinks),
      ).toHaveLength(1)
    })

    it('uses the inverse social links variant', () => {
      const wrapper = mountContent()

      expect(
        wrapper.getComponent(SocialLinks).props('variant'),
      ).toBe('inverse')
    })
  })
})
