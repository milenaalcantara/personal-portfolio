
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import HeroPortrait from '../HeroPortrait.vue'

import profileImage from '@/assets/images/profile.webp'
import orbitImage from '@/assets/brand/hero-orbit.svg'

describe('HeroPortrait', () => {
  it('renders the professional portrait', () => {
    const wrapper = mount(HeroPortrait)

    const portrait = wrapper.get(
      'img[alt="Retrato de Milena Alcântara"]'
    )

    expect(portrait.attributes('src')).toBe(profileImage)
  })

  it('provides accessible alternative text for the portrait', () => {
    const wrapper = mount(HeroPortrait)

    const portrait = wrapper.get('.portrait-image')

    expect(portrait.attributes('alt')).toBe(
      'Retrato de Milena Alcântara'
    )
  })

  it('prioritizes loading the professional portrait', () => {
    const wrapper = mount(HeroPortrait)

    const portrait = wrapper.get('.portrait-image')

    expect(portrait.attributes('fetchpriority')).toBe('high')
  })

  it('defines explicit portrait dimensions', () => {
    const wrapper = mount(HeroPortrait)

    const portrait = wrapper.get('.portrait-image')

    expect(portrait.attributes('width')).toBe('1000')
    expect(portrait.attributes('height')).toBe('1000')
  })

  it('renders the decorative orbit', () => {
    const wrapper = mount(HeroPortrait)

    const orbit = wrapper.get('.portrait-orbit')

    expect(orbit.attributes('src')).toBe(orbitImage)
  })

  it('hides the decorative orbit from assistive technologies', () => {
    const wrapper = mount(HeroPortrait)

    const orbit = wrapper.get('.portrait-orbit')

    expect(orbit.attributes('alt')).toBe('')
    expect(orbit.attributes('aria-hidden')).toBe('true')
  })

  it('hides ambient lighting from assistive technologies', () => {
    const wrapper = mount(HeroPortrait)

    expect(
      wrapper.get('.portrait-glow').attributes('aria-hidden')
    ).toBe('true')
  })

  it('renders an accessible professional expertise list', () => {
    const wrapper = mount(HeroPortrait)

    expect(
      wrapper.find(
        'ul[aria-label="Especialidades profissionais"]'
      ).exists()
    ).toBe(true)
  })

  it('renders exactly three professional expertise badges', () => {
    const wrapper = mount(HeroPortrait)

    const badges = wrapper.findAll('.expertise-badges li')

    expect(badges).toHaveLength(3)
  })

  it.each([
    'iOS Developer',
    'Front-end Developer',
    'Generalista',
  ])('renders the %s expertise badge', (label) => {
    const wrapper = mount(HeroPortrait)

    const badges = wrapper.findAll('.expertise-badges li')

    expect(
      badges.some((badge) => badge.text() === label)
    ).toBe(true)
  })

  it('renders an icon for each expertise badge', () => {
    const wrapper = mount(HeroPortrait)

    const badges = wrapper.findAll('.expertise-badges li')

    badges.forEach((badge) => {
      expect(badge.find('svg').exists()).toBe(true)
    })
  })

  it('hides decorative icons from assistive technologies', () => {
    const wrapper = mount(HeroPortrait)

    const icons = wrapper.findAll('.expertise-badges svg')

    expect(icons).toHaveLength(3)

    icons.forEach((icon) => {
      expect(icon.attributes('aria-hidden')).toBe('true')
    })
  })
})
