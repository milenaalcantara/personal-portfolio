import { describe, it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'

import ExperienceSection from '../ExperienceSection.vue'
import ExperienceTimeline from '../Experience/ExperienceTimeline.vue'

enableAutoUnmount(afterEach)

describe('ExperienceSection', () => {
  function mountComponent() {
    return mount(ExperienceSection)
  }

  it('renders the experience section', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.find('section#experience').exists(),
    ).toBe(true)
  })

  it('renders the section eyebrow', () => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain(
      'Trajetória profissional',
    )
  })

  it('renders the section heading', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('h2').text()).toBe('Experiência')
  })

  it('associates the section with its accessible heading', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('section').attributes('aria-labelledby'),
    ).toBe(wrapper.get('h2').attributes('id'))
  })

  it('renders the ExperienceTimeline component', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.findComponent(ExperienceTimeline).exists(),
    ).toBe(true)
  })

  it('maintains the heading hierarchy', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('h1')).toHaveLength(0)
    expect(wrapper.findAll('h2')).toHaveLength(1)
    expect(wrapper.findAll('h3')).toHaveLength(4)
  })
})