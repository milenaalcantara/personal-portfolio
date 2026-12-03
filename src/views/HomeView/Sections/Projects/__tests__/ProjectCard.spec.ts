import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import type {
  Project,
  ProjectCategory,
  ProjectContext,
  ProjectLinkType,
} from '@/models/project'

import ProjectCard from '../ProjectCard.vue'

enableAutoUnmount(afterEach)

const sampleProject: Project = {
  id: 'sample-project',
  title: 'Sample Project',
  description: 'An accessible digital product.',
  contribution: 'Development of reusable interfaces.',
  category: 'multiplatform',
  context: 'professional',
  technologies: [
    'Swift',
    'TypeScript',
    'REST APIs',
  ],
  image: {
    src: '/images/sample-project.webp',
    alt: 'Sample project interface',
  },
  links: [
    {
      type: 'website',
      url: 'https://example.com/project',
    },
  ],
  featured: true,
}

function mountCard(
  overrides: Partial<Project> = {},
) {
  return mount(ProjectCard, {
    props: {
      project: {
        ...sampleProject,
        ...overrides,
      },
    },
  })
}

describe('ProjectCard', () => {
  describe('rendering', () => {
    it('renders a semantic article', () => {
      const wrapper = mountCard()

      expect(wrapper.find('article').exists()).toBe(true)

      expect(
        wrapper.get('article').attributes('aria-labelledby'),
      ).toBe(wrapper.get('h3').attributes('id'))
    })

    it('renders the project title', () => {
      const wrapper = mountCard()

      expect(wrapper.get('h3').text()).toBe(
        sampleProject.title,
      )
    })

    it('renders the project description', () => {
      const wrapper = mountCard()

      expect(wrapper.text()).toContain(
        sampleProject.description,
      )
    })

    it('renders the individual contribution', () => {
      const wrapper = mountCard()

      expect(wrapper.text()).toContain(
        sampleProject.contribution,
      )
    })
  })

  describe('classification', () => {
    const categories: [ProjectCategory, string][] = [
      ['ios', 'iOS & Mobile'],
      ['frontend', 'Front-end Web'],
      ['multiplatform', 'Mobile & Web'],
    ]

    it.each(categories)(
      'renders the label for category %s',
      (category, label) => {
        const wrapper = mountCard({ category })

        expect(wrapper.text()).toContain(label)
      },
    )

    const contexts: [ProjectContext, string][] = [
      ['personal', 'Pessoal'],
      ['professional', 'Profissional'],
      ['academic', 'Acadêmico'],
    ]

    it.each(contexts)(
      'renders the label for context %s',
      (context, label) => {
        const wrapper = mountCard({ context })

        expect(wrapper.text()).toContain(label)
      },
    )
  })

  describe('image', () => {
    it('renders the project image', () => {
      const wrapper = mountCard()

      expect(
        wrapper.get('img').attributes('src'),
      ).toBe(sampleProject.image?.src)
    })

    it('provides alternative text', () => {
      const wrapper = mountCard()

      expect(
        wrapper.get('img').attributes('alt'),
      ).toBe(sampleProject.image?.alt)
    })

    it('uses lazy loading and asynchronous decoding', () => {
      const wrapper = mountCard()
      const image = wrapper.get('img')

      expect(image.attributes('loading')).toBe('lazy')

      expect(image.attributes('decoding')).toBe('async')
    })

    it('renders a decorative fallback when no image exists', () => {
      const wrapper = mountCard({ image: null })

      expect(wrapper.find('img').exists()).toBe(false)

      const fallback = wrapper.get(
        'svg[data-icon="code"]',
      )

      expect(
        fallback.attributes('aria-hidden'),
      ).toBe('true')
    })
  })

  describe('technologies', () => {
    it('renders an accessible technology list', () => {
      const wrapper = mountCard()

      expect(
        wrapper.get('ul').attributes('aria-label'),
      ).toBe(
        `Tecnologias do projeto ${sampleProject.title}`,
      )
    })

    it('renders all technologies in the original order', () => {
      const wrapper = mountCard()

      const technologies = wrapper
        .findAll('ul li')
        .map((item) => item.text())

      expect(technologies).toEqual(
        sampleProject.technologies,
      )
    })
  })

  describe('links', () => {
    it('renders the correct project destination', () => {
      const wrapper = mountCard()

      expect(
        wrapper.get('a').attributes('href'),
      ).toBe('https://example.com/project')
    })

    it('opens external links securely in a new tab', () => {
      const wrapper = mountCard()
      const link = wrapper.get('a')

      expect(link.attributes('target')).toBe('_blank')

      expect(link.attributes('rel')).toBe(
        'noopener noreferrer',
      )
    })

    it('provides an accessible link name', () => {
      const wrapper = mountCard()

      expect(
        wrapper.get('a').attributes('aria-label'),
      ).toBe(
        'Acessar projeto — Sample Project (nova aba)',
      )
    })

    const linkTypes: [ProjectLinkType, string][] = [
      ['github', 'Ver código'],
      ['website', 'Acessar projeto'],
      ['app-store', 'Ver na App Store'],
    ]

    it.each(linkTypes)(
      'renders the correct label for link type %s',
      (type, label) => {
        const wrapper = mountCard({
          links: [
            {
              type,
              url: 'https://example.com',
            },
          ],
        })

        expect(wrapper.get('a').text()).toBe(label)
      },
    )

    it('supports multiple project links', () => {
      const wrapper = mountCard({
        links: [
          {
            type: 'github',
            url: 'https://example.com/repository',
          },
          {
            type: 'website',
            url: 'https://example.com/project',
          },
          {
            type: 'app-store',
            url: 'https://example.com/app',
          },
        ],
      })

      const links = wrapper.findAll('a')

      expect(links).toHaveLength(3)

      expect(
        links.map((link) => link.attributes('href')),
      ).toEqual([
        'https://example.com/repository',
        'https://example.com/project',
        'https://example.com/app',
      ])
    })

    it('does not render links when none are provided', () => {
      const wrapper = mountCard({ links: [] })

      expect(wrapper.findAll('a')).toHaveLength(0)
    })
  })

  describe('reactivity', () => {
    it('updates when the project prop changes', async () => {
      const wrapper = mountCard()

      await wrapper.setProps({
        project: {
          ...sampleProject,
          id: 'updated-project',
          title: 'Updated Project',
        },
      })

      expect(wrapper.get('h3').text()).toBe(
        'Updated Project',
      )

      expect(
        wrapper.get('h3').attributes('id'),
      ).toBe('project-title-updated-project')

      expect(
        wrapper.get('article').attributes('aria-labelledby'),
      ).toBe('project-title-updated-project')
    })
  })
})
