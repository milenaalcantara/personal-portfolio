import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import { projects } from '@/data/projects'

import ProjectList from '../ProjectList.vue'
import ProjectCard from '../ProjectCard.vue'

enableAutoUnmount(afterEach)

const featuredProjects = projects.filter(
  (project) => project.featured,
)

const additionalProjects = projects.filter(
  (project) => !project.featured,
)

describe('ProjectList', () => {
  describe('rendering', () => {
    it('renders a semantic project list', () => {
      const wrapper = mount(ProjectList)

      expect(wrapper.find('ul#project-list').exists()).toBe(true)
    })

    it('initially renders only featured projects', () => {
      const wrapper = mount(ProjectList)

      expect(
        wrapper.findAllComponents(ProjectCard),
      ).toHaveLength(featuredProjects.length)
    })

    it('preserves the featured project order', () => {
      const wrapper = mount(ProjectList)

      const renderedIds = wrapper
        .findAllComponents(ProjectCard)
        .map((card) => card.props('project').id)

      expect(renderedIds).toEqual(
        featuredProjects.map((project) => project.id),
      )
    })

    it('does not initially render additional projects', () => {
      const wrapper = mount(ProjectList)

      const renderedIds = wrapper
        .findAllComponents(ProjectCard)
        .map((card) => card.props('project').id)

      for (const project of additionalProjects) {
        expect(renderedIds).not.toContain(project.id)
      }
    })
  })

  describe('expansion', () => {
    it('renders the initial expansion button', () => {
      const wrapper = mount(ProjectList)

      expect(wrapper.get('button').text()).toBe(
        'Explorar todos os projetos',
      )
    })

    it('renders all projects when expanded', async () => {
      const wrapper = mount(ProjectList)

      await wrapper.get('button').trigger('click')

      expect(
        wrapper.findAllComponents(ProjectCard),
      ).toHaveLength(projects.length)
    })

    it('keeps featured projects first when expanded', async () => {
      const wrapper = mount(ProjectList)

      await wrapper.get('button').trigger('click')

      const renderedIds = wrapper
        .findAllComponents(ProjectCard)
        .map((card) => card.props('project').id)

      expect(renderedIds).toEqual(
        [...featuredProjects, ...additionalProjects]
          .map((project) => project.id),
      )
    })

    it('updates the button label when expanded', async () => {
      const wrapper = mount(ProjectList)

      await wrapper.get('button').trigger('click')

      expect(wrapper.get('button').text()).toBe(
        'Mostrar menos',
      )
    })

    it('restores featured projects when collapsed', async () => {
      const wrapper = mount(ProjectList)
      const button = wrapper.get('button')

      await button.trigger('click')
      await button.trigger('click')

      expect(
        wrapper.findAllComponents(ProjectCard),
      ).toHaveLength(featuredProjects.length)
    })

    it('restores the initial button label when collapsed', async () => {
      const wrapper = mount(ProjectList)
      const button = wrapper.get('button')

      await button.trigger('click')
      await button.trigger('click')

      expect(button.text()).toBe(
        'Explorar todos os projetos',
      )
    })
  })

  describe('accessibility', () => {
    it('provides an accessible list name', () => {
      const wrapper = mount(ProjectList)

      expect(
        wrapper.get('#project-list').attributes('aria-label'),
      ).toBe('Projetos do portfólio')
    })

    it('uses a native button with the correct type', () => {
      const wrapper = mount(ProjectList)

      expect(
        wrapper.get('button').attributes('type'),
      ).toBe('button')
    })

    it('associates the button with the controlled list', () => {
      const wrapper = mount(ProjectList)

      expect(
        wrapper.get('button').attributes('aria-controls'),
      ).toBe(
        wrapper.get('#project-list').attributes('id'),
      )
    })

    it('communicates the expansion state', async () => {
      const wrapper = mount(ProjectList)
      const button = wrapper.get('button')

      expect(
        button.attributes('aria-expanded'),
      ).toBe('false')

      await button.trigger('click')

      expect(
        button.attributes('aria-expanded'),
      ).toBe('true')

      await button.trigger('click')

      expect(
        button.attributes('aria-expanded'),
      ).toBe('false')
    })
  })
})
