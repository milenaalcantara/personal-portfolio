
import type { RouterScrollBehavior } from 'vue-router'

export const scrollBehavior: RouterScrollBehavior = (
  to,
  _from,
  savedPosition,
) => {
  if (savedPosition) {
    return savedPosition
  }

  if (!to.hash) {
    return { top: 0 }
  }

  const target = document.getElementById(to.hash.slice(1))

  if (!target) {
    return false
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  const scrollMarginTop =
    Number.parseFloat(
      window.getComputedStyle(target).scrollMarginTop,
    ) || 0

  return {
    el: target,
    top: scrollMarginTop,
    behavior: prefersReducedMotion ? 'instant' : 'smooth',
  }
}
