
import { describe, it, expect, afterEach } from 'vitest'
import {
  mount,
  RouterLinkStub,
  enableAutoUnmount,
} from '@vue/test-utils'

import HeroActions from '../HeroActions.vue'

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

  it('renders an accessible professional links list', () => {
    const wrapper = mountComponent()

    expect(
      wrapper.find(
        'ul[aria-label="Redes profissionais e contato"]'
      ).exists()
    ).toBe(true)
  })

  it('renders exactly three professional links', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('ul li a')).toHaveLength(3)
  })

  it.each([
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/milimaalc/',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/milenaalcantara',
    },
  ])('renders the correct $name link', ({ name, url }) => {
    const wrapper = mountComponent()

    const link = wrapper.get(
      `a[aria-label="${name} (nova aba)"]`
    )

    expect(link.attributes('href')).toBe(url)
  })

  it.each([
    'LinkedIn',
    'GitHub',
  ])('opens %s securely in a new tab', (name) => {
    const wrapper = mountComponent()

    const link = wrapper.get(
      `a[aria-label="${name} (nova aba)"]`
    )

    expect(link.attributes('target')).toBe('_blank')

    const rel = link.attributes('rel')?.split(/\s+/)

    expect(rel).toContain('noopener')
    expect(rel).toContain('noreferrer')
  })

  it('renders the correct email contact link', () => {
    const wrapper = mountComponent()

    const link = wrapper.get(
      'a[aria-label="Enviar e-mail"]'
    )

    expect(link.attributes('href')).toBe(
      'mailto:milimaalc.dev@gmail.com'
    )
  })

  it('does not open the email link in a new tab', () => {
    const wrapper = mountComponent()

    const link = wrapper.get(
      'a[aria-label="Enviar e-mail"]'
    )

    expect(link.attributes('target')).toBeUndefined()
    expect(link.attributes('rel')).toBeUndefined()
  })

  it('renders an icon for every action', () => {
    const wrapper = mountComponent()

    expect(wrapper.findAll('svg')).toHaveLength(5)
  })

  it('hides decorative icons from assistive technologies', () => {
    const wrapper = mountComponent()

    wrapper.findAll('svg').forEach((icon) => {
      expect(icon.attributes('aria-hidden')).toBe('true')
    })
  })
})
