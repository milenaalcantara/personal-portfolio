
import { describe, it, expect, afterEach } from 'vitest'
import {
  mount,
  RouterLinkStub,
  enableAutoUnmount,
} from '@vue/test-utils'

import HeroActions from '../HeroActions.vue'
import SocialLinks from '@/components/ui/SocialLinks.vue'

enableAutoUnmount(afterEach)

function mountComponent() {
  return mount(HeroActions, {
    global: {
      stubs: {
        RouterLink: RouterLinkStub,
      },
    },
  })
}

describe('HeroActions', () => {
  it('renders the explore projects action', () => {
    const wrapper = mountComponent()

    const link = wrapper.getComponent(RouterLinkStub)

    expect(link.text()).toBe('Explorar projetos')
  })

  it('navigates to the projects section', () => {
    const wrapper = mountComponent()

    const link = wrapper.getComponent(RouterLinkStub)

    expect(link.props('to')).toEqual({
      name: 'home',
      hash: '#projects',
    })
  })

  it('renders the resume download action', () => {
    const wrapper = mountComponent()

    const link = wrapper.get('a[download]')

    expect(link.text()).toBe('Meu currículo')
  })

  it('points to the correct resume document', () => {
    const wrapper = mountComponent()

    const link = wrapper.get('a[download]')

    expect(link.attributes('href')).toBe(
      `${import.meta.env.BASE_URL}documents/milena-alcantara-curriculo.pdf`
    )
  })

  it('provides a descriptive resume download filename', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.get('a[download]').attributes('download')
    ).toBe('Milena-Alcantara-Curriculo.pdf')
  })

  it('integrates the professional social links component', () => {
    const wrapper = mount(HeroActions, {
      global: {
        stubs: {
          RouterLink: true,
        },
      },
    })

    expect(
      wrapper.findComponent(SocialLinks).exists(),
    ).toBe(true)
  })

  it('uses the default social links variant', () => {
    const wrapper = mount(HeroActions, {
      global: {
        stubs: {
          RouterLink: true,
        },
      },
    })

    expect(
      wrapper.getComponent(SocialLinks).props('variant'),
    ).toBe('default')
  })

  it('renders decorative icons for the primary actions', () => {
    const wrapper = mount(HeroActions, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })

    const icons = wrapper.findAll('.hero-action svg')

    expect(icons).toHaveLength(2)

    icons.forEach((icon) => {
      expect(icon.attributes('aria-hidden')).toBe('true')
    })
  })
})
