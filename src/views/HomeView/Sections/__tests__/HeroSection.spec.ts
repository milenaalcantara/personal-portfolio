
import { describe, it, expect, afterEach } from 'vitest'

import {
  mount,
  flushPromises,
  enableAutoUnmount,
} from '@vue/test-utils'

import {
  createRouter,
  createMemoryHistory,
} from 'vue-router'

import HeroSection from '../HeroSection.vue'
import HeroContent from '../Hero/HeroContent.vue'
import HeroPortrait from '../Hero/HeroPortrait.vue'
import HeroActions from '../Hero/HeroActions.vue'
import ExpertiseBar from '../Hero/ExpertiseBar.vue'

enableAutoUnmount(afterEach)

async function mountComponent() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'home',
        component: {
          template: '<div />',
        },
      },
    ],
  })

  await router.push('/')
  await router.isReady()

  const wrapper = mount(HeroSection, {
    global: {
      plugins: [router],
    },
  })

  return { wrapper, router }
}

describe('HeroSection', () => {
  it('renders the home section', async () => {
    const { wrapper } = await mountComponent()

    expect(
      wrapper.find('section#home').exists()
    ).toBe(true)
  })

  it('associates the section with its main heading', async () => {
    const { wrapper } = await mountComponent()

    const section = wrapper.get('section#home')
    const heading = wrapper.get('h1')

    expect(section.attributes('aria-labelledby')).toBe(
      heading.attributes('id')
    )
  })

  it('renders exactly one main heading', async () => {
    const { wrapper } = await mountComponent()

    expect(wrapper.findAll('h1')).toHaveLength(1)
  })

  it('renders the hero content component', async () => {
    const { wrapper } = await mountComponent()

    expect(
      wrapper.findComponent(HeroContent).exists()
    ).toBe(true)
  })

  it('renders the hero actions component', async () => {
    const { wrapper } = await mountComponent()

    expect(
      wrapper.findComponent(HeroActions).exists()
    ).toBe(true)
  })

  it('renders the professional portrait component', async () => {
    const { wrapper } = await mountComponent()

    expect(
      wrapper.findComponent(HeroPortrait).exists()
    ).toBe(true)
  })

  it('renders the expertise bar component', async () => {
    const { wrapper } = await mountComponent()

    expect(
      wrapper.findComponent(ExpertiseBar).exists()
    ).toBe(true)
  })

  it('renders the complete hero composition', async () => {
    const { wrapper } = await mountComponent()

    expect(wrapper.text()).toContain('Building solutions.')
    expect(wrapper.text()).toContain('Connecting ideas.')
    expect(wrapper.text()).toContain('Explorar projetos')
    expect(wrapper.text()).toContain('Meu currículo')

    expect(
      wrapper.find(
        'img[alt="Retrato de Milena Alcântara"]'
      ).exists()
    ).toBe(true)

    expect(
      wrapper.find(
        'ul[aria-label="Áreas de atuação"]'
      ).exists()
    ).toBe(true)
  })

  it('navigates to the projects section when the primary action is clicked', async () => {
    const { wrapper, router } = await mountComponent()

    const link = wrapper.get('a[href="/#projects"]')

    await link.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.name).toBe('home')
    expect(router.currentRoute.value.hash).toBe('#projects')
  })
})
