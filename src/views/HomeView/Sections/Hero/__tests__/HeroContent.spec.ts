
import { describe, it, expect, afterEach } from 'vitest'
import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import HeroContent from '../HeroContent.vue'

enableAutoUnmount(afterEach)

describe('HeroContent', () => {
  it('renders the professional title', () => {
    const wrapper = mount(HeroContent)

    expect(wrapper.text()).toContain('Software Developer')
  })

  it('renders exactly one main heading', () => {
    const wrapper = mount(HeroContent)

    expect(wrapper.findAll('h1')).toHaveLength(1)
  })

  it('renders the complete brand slogan', () => {
    const wrapper = mount(HeroContent)

    const heading = wrapper.get('h1')

    expect(
      heading.text().replace(/\s+/g, ' ').trim()
    ).toBe('Building solutions. Connecting ideas.')
  })

  it('provides an identifier for the main heading', () => {
    const wrapper = mount(HeroContent)

    expect(
      wrapper.get('h1').attributes('id')
    ).toBe('hero-title')
  })

  it('declares the English language for the slogan', () => {
    const wrapper = mount(HeroContent)

    expect(
      wrapper.get('h1').attributes('lang')
    ).toBe('en')
  })

  it('renders the professional description', () => {
    const wrapper = mount(HeroContent)

    const paragraphs = wrapper.findAll('p')

    const description = paragraphs.find(
      (paragraph) =>
        paragraph.text().includes('Desenvolvimento iOS')
    )

    expect(description).toBeDefined()

    expect(
      description?.text().replace(/\s+/g, ' ').trim()
    ).toBe(
      'Desenvolvimento iOS, mobile e front-end web ' +
      'com foco em produtos de qualidade, acessíveis ' +
      'e com experiência de uso significativa.'
    )
  })

  it.each([
    'iOS',
    'mobile',
    'front-end web',
  ])('highlights %s as a professional expertise', (expertise) => {
    const wrapper = mount(HeroContent)

    expect(wrapper.text()).toContain(expertise)
  })
})
