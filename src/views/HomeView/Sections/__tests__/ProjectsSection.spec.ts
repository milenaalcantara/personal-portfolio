import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import { projects } from '@/data/projects'

import ProjectsSection from '../ProjectsSection.vue'
import ProjectList from '../Projects/ProjectList.vue'

enableAutoUnmount(afterEach)

describe('ProjectsSection', () => {
  it('renders a semantic section with the correct id', () => {
    const wrapper = mount(ProjectsSection)

    expect(
      wrapper.find('section#projects').exists(),
    ).toBe(true)
  })

  it('renders the section eyebrow', () => {
    const wrapper = mount(ProjectsSection)

    expect(wrapper.text()).toContain('Portfólio')
  })

  it('renders the section heading', () => {
    const wrapper = mount(ProjectsSection)

    expect(wrapper.get('h2').text()).toBe('Projetos')
  })

  it('associates the section with its heading', () => {
    const wrapper = mount(ProjectsSection)

    expect(
      wrapper.get('section').attributes('aria-labelledby'),
    ).toBe(
      wrapper.get('h2').attributes('id'),
    )
  })

  it('renders the project list component', () => {
    const wrapper = mount(ProjectsSection)

    expect(
      wrapper.findComponent(ProjectList).exists(),
    ).toBe(true)
  })

  it('preserves the semantic heading hierarchy', () => {
    const wrapper = mount(ProjectsSection)

    const featuredCount = projects.filter(
      (project) => project.featured,
    ).length

    expect(wrapper.findAll('h1')).toHaveLength(0)

    expect(wrapper.findAll('h2')).toHaveLength(1)

    expect(wrapper.findAll('h3')).toHaveLength(
      featuredCount,
    )
  })
})
