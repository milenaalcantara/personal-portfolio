import { describe, it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'

import { experiences } from '@/data/experiences'

import ExperienceTimeline from '../ExperienceTimeline.vue'
import ExperienceItem from '../ExperienceItem.vue'

enableAutoUnmount(afterEach)

describe('ExperienceTimeline', () => {
  function mountComponent() {
    return mount(ExperienceTimeline)
  }

  it('renders an ordered list', () => {
    const wrapper = mountComponent()

    expect(wrapper.find('ol').exists()).toBe(true)
  })

  it('provides an accessible timeline label', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('ol').attributes('aria-label')).toBe(
      'Histórico profissional',
    )
  })

  it('renders four experiences initially', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.findAllComponents(ExperienceItem),
    ).toHaveLength(4)
  })

  it('preserves the experience order', () => {
    const wrapper = mountComponent()

    const renderedIds = wrapper
      .findAllComponents(ExperienceItem)
      .map((item) => item.props('experience').id)

    expect(renderedIds).toEqual(
      experiences.slice(0, 4).map((item) => item.id),
    )
  })

  it('renders the expand button', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('button').text()).toBe(
      'Ver toda a trajetória',
    )
  })

  it('uses a non-submit button', () => {
    const wrapper = mountComponent()

    expect(wrapper.get('button').attributes('type')).toBe(
      'button',
    )
  })

  it('is collapsed by default', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('button').attributes('aria-expanded'),
    ).toBe('false')
  })

  it('associates the button with the controlled timeline', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('button').attributes('aria-controls'),
    ).toBe(wrapper.get('ol').attributes('id'))
  })

  it('renders all experiences after expansion', async () => {
    const wrapper = mountComponent()

    await wrapper.get('button').trigger('click')

    expect(
      wrapper.findAllComponents(ExperienceItem),
    ).toHaveLength(experiences.length)
  })

  it('updates the button label after expansion', async () => {
    const wrapper = mountComponent()

    await wrapper.get('button').trigger('click')

    expect(wrapper.get('button').text()).toBe(
      'Mostrar menos',
    )
  })

  it('updates the accessible expanded state', async () => {
    const wrapper = mountComponent()

    await wrapper.get('button').trigger('click')

    expect(
      wrapper.get('button').attributes('aria-expanded'),
    ).toBe('true')
  })

  it('collapses the timeline after a second click', async () => {
    const wrapper = mountComponent()

    await wrapper.get('button').trigger('click')
    await wrapper.get('button').trigger('click')

    expect(
      wrapper.findAllComponents(ExperienceItem),
    ).toHaveLength(4)
  })

  it('restores the initial button state after collapsing', async () => {
    const wrapper = mountComponent()

    await wrapper.get('button').trigger('click')
    await wrapper.get('button').trigger('click')

    expect(wrapper.get('button').text()).toBe(
      'Ver toda a trajetória',
    )

    expect(
      wrapper.get('button').attributes('aria-expanded'),
    ).toBe('false')
  })

  it('hides the decorative button icon', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('button svg').attributes('aria-hidden'),
    ).toBe('true')
  })
})