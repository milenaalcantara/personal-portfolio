import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mount, flushPromises, enableAutoUnmount } from '@vue/test-utils'
import {
  createRouter,
  createMemoryHistory,
  type Router,
} from 'vue-router'

import DesktopNavigation from '@/components/layout/DesktopNavigation.vue'

enableAutoUnmount(afterEach)

describe('DesktopNavigation', () => {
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

  function mountNavigation() {
    return mount(DesktopNavigation, {
      global: {
        plugins: [router],
      },
    })
  }

  it('renders an accessible navigation landmark', () => {
    const wrapper = mountNavigation()

    const navigation = wrapper.get('nav')

    expect(navigation.attributes('aria-label')).toBe(
      'Navegação principal',
    )
  })

  it('renders all navigation links', () => {
    const wrapper = mountNavigation()

    expect(wrapper.findAll('a')).toHaveLength(4)
  })

  it.each([
    ['Início', '#home'],
    ['Skills', '#skills'],
    ['Sobre', '#about'],
    ['Projetos', '#projects'],
  ])('renders the %s link with the correct href', (label, hash) => {
    const wrapper = mountNavigation()

    const link = wrapper.get(`a[href="/${hash}"]`)

    expect(link.text()).toBe(label)
  })

  it.each([
    '#home',
    '#skills',
    '#about',
    '#projects',
  ])('navigates to %s when its link is clicked', async (hash) => {
    const wrapper = mountNavigation()

    await wrapper.get(`a[href="/${hash}"]`).trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.hash).toBe(hash)
    expect(router.currentRoute.value.name).toBe('home')
  })
})