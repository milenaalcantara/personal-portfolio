import { describe, it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'

import AboutHighlights from '../AboutHighlights.vue'

enableAutoUnmount(afterEach)

describe('AboutHighlights', () => {
  function mountComponent() {
    return mount(AboutHighlights)
  }

  it('renders an accessible highlights list', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('ul').attributes('aria-label')).toBe(
      'Destaques profissionais',
    )
  })

  it('renders exactly four professional highlights', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('li')).toHaveLength(4)
  })

  it.each([
    ['Desde 2021', 'Construindo soluções digitais'],
    ['Alumni', 'Apple Developer Academy'],
    ['+10 projetos', 'Desenvolvimento de produtos digitais'],
    ['Tech & Crafts', 'Tecnologia e criatividade'],
  ])('renders the %s highlight', (title, description) => {
    const wrapper = mountComponent()

    const highlight = wrapper
      .findAll('li')
      .find((item) => item.text().includes(title))

    expect(highlight).toBeDefined()
    expect(highlight?.text()).toContain(description)
  })

  it('renders one icon per highlight', () => {
    const wrapper = mountComponent()

    wrapper.findAll('li').forEach((item) => {
      expect(item.findAll('svg')).toHaveLength(1)
    })
  })

  it('hides decorative icons from assistive technologies', () => {
    const wrapper = mountComponent()

    wrapper.findAll('svg').forEach((icon) => {
      expect(icon.attributes('aria-hidden')).toBe('true')
    })
  })

  it('does not introduce unnecessary interactive elements', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('button, a')).toHaveLength(0)
  })
})