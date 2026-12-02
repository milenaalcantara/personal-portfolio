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

import AppHeader from '@/components/layout/AppHeader.vue'
import BrandLogo from '@/components/ui/BrandLogo.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import DesktopNavigation from '@/components/layout/DesktopNavigation.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'

enableAutoUnmount(afterEach)

describe('AppHeader', () => {
  let router: Router

  beforeEach(async () => {
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/',
          name: 'home',
          component: {
            template: '<div>Home</div>',
          },
        },
      ],
    })

    await router.push('/')
    await router.isReady()
  })

  function mountHeader() {
    return mount(AppHeader, {
      global: {
        plugins: [router],
        stubs: {
          BrandLogo: true,
          ThemeToggle: true,
          DesktopNavigation: true,
          MobileNavigation: true,
        },
      },
    })
  }

  it('renders a semantic header element', () => {
    const wrapper = mountHeader()

    expect(wrapper.find('header').exists()).toBe(true)
  })

  it('renders the brand logo', () => {
    const wrapper = mountHeader()

    expect(wrapper.findComponent(BrandLogo).exists())
      .toBe(true)
  })

  it('renders the developer name in the brand link', () => {
    const wrapper = mountHeader()
    const link = wrapper.get('a[href="/#home"]')

    expect(link.text()).toContain('Milena Alcântara')
  })

  it('renders the professional title in the brand link', () => {
    const wrapper = mountHeader()
    const link = wrapper.get('a[href="/#home"]')

    expect(link.text()).toContain('Software Developer')
  })

  it('declares the English language for the professional title', () => {
    const wrapper = mountHeader()
    const link = wrapper.get('a[href="/#home"]')
    const title = link.get('[lang="en"]')

    expect(title.text()).toBe('Software Developer')
  })

  it('provides an accessible home link', () => {
    const wrapper = mountHeader()
    const link = wrapper.get('a[href="/#home"]')

    expect(link.attributes('aria-label'))
      .toBe('Milena Alcântara — Início')
  })

  it('navigates home when the brand link is clicked', async () => {
    await router.push({
      name: 'home',
      hash: '#projects',
    })

    const wrapper = mountHeader()

    await wrapper.get('a[href="/#home"]').trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.hash).toBe('#home')
  })

  it('renders the desktop navigation', () => {
    const wrapper = mountHeader()

    expect(wrapper.findComponent(DesktopNavigation).exists())
      .toBe(true)
  })

  it('renders the mobile navigation', () => {
    const wrapper = mountHeader()

    expect(wrapper.findComponent(MobileNavigation).exists())
      .toBe(true)
  })

  it('renders the desktop theme selector', () => {
    const wrapper = mountHeader()

    expect(wrapper.findComponent(ThemeToggle).exists())
      .toBe(true)
  })
})