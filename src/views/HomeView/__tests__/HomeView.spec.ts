import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
} from 'vitest'

import {
  mount,
  flushPromises,
  enableAutoUnmount,
} from '@vue/test-utils'

import {
  createRouter,
  createMemoryHistory,
  type Router,
} from 'vue-router'

import HomeView from '../HomeView.vue'
import AboutSection from '../Sections/AboutSection.vue'
import ExperienceSection from '../Sections/ExperienceSection.vue'

enableAutoUnmount(afterEach)

describe('HomeView', () => {
  let router: Router

  beforeEach(async () => {
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/',
          name: 'home',
          component: HomeView,
        },
      ],
    })

    await router.push('/')
    await router.isReady()
  })

  function mountHome() {
    return mount(HomeView, {
      global: {
        plugins: [router],
      },
    })
  }

  it('renders an accessible main content landmark', () => {
    const wrapper = mountHome()

    expect(
      wrapper.find('main#main-content').exists(),
    ).toBe(true)
  })

  it('renders the About section', () => {
    const wrapper = mountHome()

    expect(
      wrapper.findComponent(AboutSection).exists(),
    ).toBe(true)
  })

  it('renders the Experience section', () => {
    const wrapper = mountHome()

    expect(
      wrapper.findComponent(ExperienceSection).exists(),
    ).toBe(true)
  })

  it('renders About before Experience', () => {
    const wrapper = mountHome()

    const sectionIds = wrapper
      .findAll('section')
      .map((section) => section.attributes('id'))

    expect(sectionIds.indexOf('about')).toBeGreaterThanOrEqual(0)

    expect(sectionIds.indexOf('experience')).toBeGreaterThan(
      sectionIds.indexOf('about'),
    )
  })

  it('navigates from About to Experience', async () => {
    const wrapper = mountHome()

    const about = wrapper.get('#about')
    const link = about.get('a[href="/#experience"]')

    await link.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.name).toBe('home')
    expect(router.currentRoute.value.hash).toBe('#experience')

    expect(
      wrapper.find('#experience').exists(),
    ).toBe(true)
  })

  it('renders unique section identifiers', () => {
    const wrapper = mountHome()

    const ids = wrapper
      .findAll('section[id]')
      .map((section) => section.attributes('id'))

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('maintains a single primary heading', () => {
    const wrapper = mountHome()

    expect(wrapper.findAll('h1')).toHaveLength(1)
  })
})