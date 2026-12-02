
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
} from 'vitest'

import {
  createRouter,
  createMemoryHistory,
} from 'vue-router'

import { scrollBehavior } from '../scrollBehavior'

describe('scrollBehavior', () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'home',
        component: { template: '<div>Home</div>' },
      },
    ],
  })

  async function resolveRoute(path: string) {
    await router.push(path)

    return router.currentRoute.value
  }

  function mockReducedMotion(matches: boolean) {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({ matches }),
    )
  }

  function createTarget(scrollMarginTop = '96px') {
    const target = document.createElement('section')

    target.id = 'projects'
    target.style.scrollMarginTop = scrollMarginTop

    document.body.appendChild(target)

    return target
  }

  beforeEach(async () => {
    mockReducedMotion(false)

    await router.push('/')
    await router.isReady()
  })

  afterEach(() => {
    document.getElementById('projects')?.remove()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('scrolls to the top when no hash is provided', async () => {
    const from = router.currentRoute.value
    const to = await resolveRoute('/')

    expect(scrollBehavior(to, from, null)).toEqual({
      top: 0,
    })
  })

  it('restores the saved scroll position', async () => {
    const from = router.currentRoute.value
    const to = await resolveRoute('/')

    const savedPosition = {
      left: 0,
      top: 450,
    }

    expect(
      scrollBehavior(to, from, savedPosition),
    ).toEqual(savedPosition)
  })

  it('prioritizes the saved position over the hash', async () => {
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    const savedPosition = {
      left: 0,
      top: 300,
    }

    expect(
      scrollBehavior(to, from, savedPosition),
    ).toEqual(savedPosition)
  })

  it('does not scroll when the target does not exist', async () => {
    const from = router.currentRoute.value
    const to = await resolveRoute('/#unknown')

    expect(scrollBehavior(to, from, null)).toBe(false)
  })

  it('scrolls to the target element', async () => {
    const target = createTarget()
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    expect(scrollBehavior(to, from, null)).toMatchObject({
      el: target,
    })
  })

  it('uses the CSS scroll margin as the top offset', async () => {
    createTarget('96px')
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    expect(scrollBehavior(to, from, null)).toMatchObject({
      top: 96,
    })
  })

  it('defaults to zero when the scroll margin is unavailable', async () => {
    createTarget('')
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    expect(scrollBehavior(to, from, null)).toMatchObject({
      top: 0,
    })
  })

  it('uses smooth scrolling by default', async () => {
    createTarget()
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    expect(scrollBehavior(to, from, null)).toMatchObject({
      behavior: 'smooth',
    })
  })

  it('uses instant scrolling when reduced motion is preferred', async () => {
    mockReducedMotion(true)
    createTarget()
    const from = router.currentRoute.value
    const to = await resolveRoute('/#projects')

    expect(scrollBehavior(to, from, null)).toMatchObject({
      behavior: 'instant',
    })
  })
})
