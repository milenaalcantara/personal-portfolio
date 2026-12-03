import { describe, it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'

import type { Experience } from '@/models/experience'

import ExperienceItem from '../ExperienceItem.vue'

enableAutoUnmount(afterEach)

const experience: Experience = {
  id: 'sample-experience',
  company: 'Example Company',
  role: 'Software Developer',
  period: {
    start: '2026-01',
    end: '2026-07',
  },
  description: 'Development of accessible digital products.',
  technologies: [
    'Swift',
    'TypeScript',
    'REST APIs',
  ],
}

describe('ExperienceItem', () => {
  function mountComponent() {
    return mount(ExperienceItem, {
      props: {
        experience,
      },
    })
  }

  it('renders an article element', () => {
    const wrapper = mountComponent()

    expect(wrapper.find('article').exists()).toBe(true)
  })

  it('renders the professional role as a heading', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('h3').text()).toBe(
      'Software Developer',
    )
  })

  it('renders the company name', () => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain('Example Company')
  })

  it('renders the experience description', () => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain(
      'Development of accessible digital products.',
    )
  })

  it('renders the formatted experience period', () => {
    const wrapper = mountComponent()

    expect(wrapper.text()).toContain(
      'jan. de 2026 — jul. de 2026',
    )
  })

  it('renders an accessible technologies list', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('ul').attributes('aria-label')).toBe(
      'Tecnologias e competências',
    )
  })

  it('renders all provided technologies', () => {
    const wrapper = mountComponent()

    const technologies = wrapper
      .findAll('li')
      .map((item) => item.text())

    expect(technologies).toEqual([
      'Swift',
      'TypeScript',
      'REST APIs',
    ])
  })

  it('hides the decorative timeline marker', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.find('[aria-hidden="true"]').exists(),
    ).toBe(true)
  })

  it('does not introduce unnecessary interactive elements', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('button, a')).toHaveLength(0)
  })

  it('updates the content when the experience prop changes', async () => {
    const wrapper = mountComponent()

    await wrapper.setProps({
      experience: {
        ...experience,
        role: 'iOS Developer',
      },
    })

    expect(wrapper.get('h3').text()).toBe('iOS Developer')
  })
})