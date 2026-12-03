import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import { skillGroups } from '@/data/skills'

import SkillsSection from '../SkillsSection.vue'
import SkillGroup from '../Skills/SkillGroup.vue'

enableAutoUnmount(afterEach)

describe('SkillsSection', () => {
  it('renders a semantic section with the correct id', () => {
    const wrapper = mount(SkillsSection)

    expect(
      wrapper.find('section#skills').exists(),
    ).toBe(true)
  })

  it('renders the section eyebrow', () => {
    const wrapper = mount(SkillsSection)

    expect(wrapper.text()).toContain(
      'Conhecimentos técnicos',
    )
  })

  it('renders the section heading', () => {
    const wrapper = mount(SkillsSection)

    expect(wrapper.get('h2').text()).toBe(
      'Competências',
    )
  })

  it('associates the section with its heading', () => {
    const wrapper = mount(SkillsSection)

    expect(
      wrapper.get('section').attributes('aria-labelledby'),
    ).toBe(
      wrapper.get('h2').attributes('id'),
    )
  })

  it('renders the section description', () => {
    const wrapper = mount(SkillsSection)

    expect(wrapper.text()).toContain(
      'Tecnologias e práticas que utilizo para construir soluções digitais de qualidade.',
    )
  })

  it('provides an accessible group list name', () => {
    const wrapper = mount(SkillsSection)

    expect(
      wrapper.find(
        'ul[aria-label="Áreas de competências técnicas"]',
      ).exists(),
    ).toBe(true)
  })

  it('renders all skill groups in their original order', () => {
    const wrapper = mount(SkillsSection)

    const renderedGroups = wrapper
      .findAllComponents(SkillGroup)
      .map((group) => group.props('group').id)

    expect(renderedGroups).toEqual(
      skillGroups.map((group) => group.id),
    )
  })

  it('preserves the semantic heading hierarchy', () => {
    const wrapper = mount(SkillsSection)

    expect(wrapper.findAll('h1')).toHaveLength(0)

    expect(wrapper.findAll('h2')).toHaveLength(1)

    expect(wrapper.findAll('h3')).toHaveLength(
      skillGroups.length,
    )
  })
})
