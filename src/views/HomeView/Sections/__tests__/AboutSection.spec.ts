import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  RouterLinkStub,
  enableAutoUnmount,
} from '@vue/test-utils'

import AboutSection from '../AboutSection.vue'
import AboutContent from '../About/AboutContent.vue'
import AboutHighlights from '../About/AboutHighlights.vue'

enableAutoUnmount(afterEach)

describe('AboutSection', () => {
  function mountComponent() {
    return mount(AboutSection, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })
  }

  it('renders the about section', () => {
    const wrapper = mountComponent()

    expect(wrapper.find('section#about').exists()).toBe(true)
  })

  it('associates the section with its accessible heading', () => {
    const wrapper = mountComponent()

    const section = wrapper.get('section')
    const heading = wrapper.get('h2')

    expect(section.attributes('aria-labelledby')).toBe(
      heading.attributes('id'),
    )
  })

  it('renders the AboutContent component', () => {
    const wrapper = mountComponent()

    expect(wrapper.findComponent(AboutContent).exists()).toBe(
      true,
    )
  })

  it('renders the AboutHighlights component', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.findComponent(AboutHighlights).exists(),
    ).toBe(true)
  })

  it('maintains the heading hierarchy', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('h1')).toHaveLength(0)
    expect(wrapper.findAll('h2')).toHaveLength(1)
  })

  it('renders all four professional highlights', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('li')).toHaveLength(4)
  })
})