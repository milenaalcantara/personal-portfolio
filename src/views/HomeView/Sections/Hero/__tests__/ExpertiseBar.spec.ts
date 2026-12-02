import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ExpertiseBar from '../ExpertiseBar.vue'

describe('ExpertiseBar', () => {
  const expertiseItems = [
    {
      title: 'iOS Development',
      description: 'Swift, UIKit, SwiftUI, Clean Architecture',
    },
    {
      title: 'Front-end Web',
      description: 'Vue, React, TypeScript, UX/UI',
    },
    {
      title: 'Soluções completas',
      description: 'Do design ao desenvolvimento',
    },
  ]

  it('renders an accessible expertise list', () => {
    const wrapper = mount(ExpertiseBar)

    const list = wrapper.get('ul')

    expect(list.attributes('aria-label'))
      .toBe('Áreas de atuação')
  })

  it('renders exactly three expertise items', () => {
    const wrapper = mount(ExpertiseBar)

    expect(wrapper.findAll('li')).toHaveLength(3)
  })

  it.each(expertiseItems)(
    'renders the $title expertise',
    ({ title, description }) => {
      const wrapper = mount(ExpertiseBar)

      const item = wrapper.findAll('li').find(
        (element) => element.text().includes(title),
      )

      expect(item).toBeDefined()
      expect(item?.text()).toContain(description)
    },
  )

  it('renders an icon for each expertise item', () => {
    const wrapper = mount(ExpertiseBar)

    const items = wrapper.findAll('li')

    items.forEach((item) => {
      expect(item.find('svg').exists()).toBe(true)
    })
  })

  it('hides decorative icons from assistive technologies', () => {
    const wrapper = mount(ExpertiseBar)

    const icons = wrapper.findAll('svg')

    expect(icons).toHaveLength(3)

    icons.forEach((icon) => {
      expect(icon.attributes('aria-hidden')).toBe('true')
    })
  })
})