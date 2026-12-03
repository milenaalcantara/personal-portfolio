import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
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

import MobileNavigation from '@/components/layout/MobileNavigation.vue'

enableAutoUnmount(afterEach)

describe('MobileNavigation', () => {
  let router: Router

  const addEventListener = vi.fn()
  const removeEventListener = vi.fn()

  beforeEach(async () => {
    vi.clearAllMocks()

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener,
        removeEventListener,
      })),
    )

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

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function mountNavigation() {
    return mount(MobileNavigation, {
      attachTo: document.body,
      global: {
        plugins: [router],
        stubs: {
          ThemeToggle: true,
        },
      },
    })
  }

  it('renders the menu closed by default', () => {
    const wrapper = mountNavigation()

    expect(wrapper.get('button').attributes('aria-expanded'))
      .toBe('false')

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)
  })

  it('provides an accessible menu button', () => {
    const wrapper = mountNavigation()
    const button = wrapper.get('button')

    expect(button.attributes('aria-label'))
      .toBe('Abrir menu')

    expect(button.attributes('aria-controls'))
      .toBe('mobile-navigation')
  })

  it('opens the menu when the button is clicked', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(true)

    expect(wrapper.get('button').attributes('aria-expanded'))
      .toBe('true')

    expect(wrapper.get('button').attributes('aria-label'))
      .toBe('Fechar menu')
  })

  it('closes the menu when the button is clicked again', async () => {
    const wrapper = mountNavigation()
    const button = wrapper.get('button')

    await button.trigger('click')
    await button.trigger('click')

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)

    expect(button.attributes('aria-expanded'))
      .toBe('false')
  })

  it('renders all navigation links in the correct order', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    const links = wrapper.findAll('nav a')

    expect(links).toHaveLength(6)

    expect(links.map((link) => link.text())).toEqual([
      'Início',
      'Sobre',
      'Experiência',
      'Projetos',
      'Competências',
      'Contato',
    ])

    expect(wrapper.get('nav').attributes('aria-label'))
      .toBe('Navegação mobile')
  })

  it.each([
    '#home',
    '#about',
    '#experience',
    '#projects',
    '#skills',
    '#contact',
  ])('navigates to %s and closes the menu', async (hash) => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')
    await wrapper.get(`a[href="/${hash}"]`).trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.name).toBe('home')
    expect(router.currentRoute.value.hash).toBe(hash)

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)

    expect(wrapper.get('button').attributes('aria-expanded'))
      .toBe('false')
  })

  it('closes the menu when Escape is pressed', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    await wrapper.get('nav a').trigger('keydown', {
      key: 'Escape',
    })

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)
  })

  it('restores focus to the menu button after Escape', async () => {
    const wrapper = mountNavigation()
    const button = wrapper.get('button')

    await button.trigger('click')

    const link = wrapper.get<HTMLAnchorElement>('nav a')

    link.element.focus()

    expect(document.activeElement).toBe(link.element)

    await link.trigger('keydown', {
      key: 'Escape',
    })

    await flushPromises()

    expect(document.activeElement).toBe(button.element)
  })

  it('closes the menu when the route changes externally', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    await router.push({
      name: 'home',
      hash: '#projects',
    })

    await flushPromises()

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)
  })

  it('registers a desktop breakpoint listener', () => {
    mountNavigation()

    expect(window.matchMedia).toHaveBeenCalledWith(
      '(min-width: 1024px)',
    )

    expect(addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )
  })

  it('closes the menu when the viewport changes to desktop', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    const listener = addEventListener.mock.calls[0]![1]

    listener({
      matches: true,
      media: '(min-width: 1024px)',
    })

    await flushPromises()

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(false)
  })

  it('keeps the menu open when the viewport remains mobile', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    const listener = addEventListener.mock.calls[0]![1]

    listener({
      matches: false,
      media: '(min-width: 1024px)',
    })

    await flushPromises()

    expect(wrapper.get('#mobile-navigation').isVisible())
      .toBe(true)
  })

  it('removes the breakpoint listener when unmounted', () => {
    const wrapper = mountNavigation()

    const listener = addEventListener.mock.calls[0]![1]

    wrapper.unmount()

    expect(removeEventListener).toHaveBeenCalledWith(
      'change',
      listener,
    )
  })

  it('includes the theme selector inside the menu', async () => {
    const wrapper = mountNavigation()

    await wrapper.get('button').trigger('click')

    expect(
      wrapper
        .get('#mobile-navigation')
        .find('theme-toggle-stub')
        .exists(),
    ).toBe(true)
  })
})
