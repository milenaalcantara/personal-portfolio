import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import { faCode } from '@fortawesome/free-solid-svg-icons'

import type { SkillGroup as SkillGroupModel } from '@/models/skill'

import SkillGroup from '../SkillGroup.vue'

enableAutoUnmount(afterEach)

const sampleGroup: SkillGroupModel = {
  id: 'sample-group',
  title: 'Software Development',
  description: 'Development of accessible digital products.',
  icon: faCode,
  skills: [
    { id: 'swift', name: 'Swift' },
    { id: 'typescript', name: 'TypeScript' },
    { id: 'git', name: 'Git' },
  ],
}

function mountGroup(
  overrides: Partial<SkillGroupModel> = {},
) {
  return mount(SkillGroup, {
    props: {
      group: {
        ...sampleGroup,
        ...overrides,
      },
    },
  })
}

describe('SkillGroup', () => {
  describe('rendering', () => {
    it('renders a semantic article', () => {
      const wrapper = mountGroup()

      expect(
        wrapper.find('article').exists(),
      ).toBe(true)
    })

    it('renders the group title', () => {
      const wrapper = mountGroup()

      expect(wrapper.get('h3').text()).toBe(
        sampleGroup.title,
      )
    })

    it('renders the group description', () => {
      const wrapper = mountGroup()

      expect(wrapper.text()).toContain(
        sampleGroup.description,
      )
    })

    it('associates the article with its heading', () => {
      const wrapper = mountGroup()

      expect(
        wrapper.get('article').attributes('aria-labelledby'),
      ).toBe(
        wrapper.get('h3').attributes('id'),
      )
    })
  })

  describe('skills and accessibility', () => {
    it('renders a decorative group icon', () => {
      const wrapper = mountGroup()

      const icon = wrapper.get(
        'svg[data-icon="code"]',
      )

      expect(
        icon.attributes('aria-hidden'),
      ).toBe('true')
    })

    it('provides an accessible skill list name', () => {
      const wrapper = mountGroup()

      expect(
        wrapper.get('ul').attributes('aria-label'),
      ).toBe(
        `Competências em ${sampleGroup.title}`,
      )
    })

    it('renders all skills in their original order', () => {
      const wrapper = mountGroup()

      const renderedSkills = wrapper
        .findAll('ul li')
        .map((skill) => skill.text())

      expect(renderedSkills).toEqual(
        sampleGroup.skills.map((skill) => skill.name),
      )
    })

    it('does not render unnecessary interactive elements', () => {
      const wrapper = mountGroup()

      expect(
        wrapper.findAll(
          'button, a, input, select, textarea, [tabindex]',
        ),
      ).toHaveLength(0)
    })
  })

  describe('edge cases and reactivity', () => {
    it('supports a group without skills', () => {
      const wrapper = mountGroup({
        skills: [],
      })

      expect(
        wrapper.findAll('ul li'),
      ).toHaveLength(0)

      expect(wrapper.get('h3').text()).toBe(
        sampleGroup.title,
      )
    })

    it('updates when the group prop changes', async () => {
      const wrapper = mountGroup()

      await wrapper.setProps({
        group: {
          ...sampleGroup,
          id: 'updated-group',
          title: 'Updated Group',
          skills: [
            {
              id: 'vue',
              name: 'Vue.js',
            },
          ],
        },
      })

      expect(wrapper.get('h3').text()).toBe(
        'Updated Group',
      )

      expect(
        wrapper.get('h3').attributes('id'),
      ).toBe('skill-group-title-updated-group')

      expect(
        wrapper.get('article').attributes('aria-labelledby'),
      ).toBe('skill-group-title-updated-group')

      expect(
        wrapper.get('ul').attributes('aria-label'),
      ).toBe('Competências em Updated Group')

      expect(
        wrapper.findAll('ul li').map((skill) => skill.text()),
      ).toEqual(['Vue.js'])
    })
  })
})
