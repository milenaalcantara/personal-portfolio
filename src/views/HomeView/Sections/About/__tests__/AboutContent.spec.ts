import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  RouterLinkStub,
  enableAutoUnmount,
} from '@vue/test-utils'

import AboutContent from '../AboutContent.vue'

enableAutoUnmount(afterEach)

describe('AboutContent', () => {
  function mountComponent() {
    return mount(AboutContent, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })
  }

  it('renders the section eyebrow', () => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain('Sobre mim')
  })

  it('renders the professional introduction', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('h2').text()).toBe(
      'Olá, eu sou a Milena.',
    )
  })

  it('renders exactly one second-level heading', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('h2')).toHaveLength(1)
  })

  it('provides an accessible heading identifier', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('h2').attributes('id')).toBe(
      'about-title',
    )
  })

  it('renders the three introduction paragraphs', () => {
    const wrapper = mountComponent()

    const paragraphs = wrapper.findAll('p')

    // One eyebrow and three introduction paragraphs.
    expect(paragraphs).toHaveLength(4)
  })

  it.each([
    'iOS',
    'mobile',
    'front-end web',
    'Apple Developer Academy',
    'costura',
    'crochê',
  ])('includes %s in the professional introduction', (content) => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain(content)
  })

  it('renders the experience navigation link', () => {
    const wrapper = mountComponent()

    const link = wrapper.getComponent(RouterLinkStub)

    expect(link.text()).toBe('Conheça minha trajetória')
  })

  it('links to the experience section', () => {
    const wrapper = mountComponent()

    const link = wrapper.getComponent(RouterLinkStub)

    expect(link.props('to')).toEqual({
      name: 'home',
      hash: '#experience',
    })
  })

  it('hides the decorative arrow from assistive technologies', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('svg').attributes('aria-hidden'),
    ).toBe('true')
  })
})