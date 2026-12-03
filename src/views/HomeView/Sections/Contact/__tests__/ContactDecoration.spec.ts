import {
  describe,
  it,
  expect,
  afterEach,
} from 'vitest'

import {
  mount,
  enableAutoUnmount,
} from '@vue/test-utils'

import ContactDecoration from '../ContactDecoration.vue'
import ribbonImage from '@/assets/brand/contact-ma-ribbon.webp'

enableAutoUnmount(afterEach)

describe('ContactDecoration', () => {
  function mountDecoration() {
    return mount(ContactDecoration)
  }

  describe('Rendering', () => {
    it('renders exactly one decorative image', () => {
      const wrapper = mountDecoration()

      expect(wrapper.findAll('img')).toHaveLength(1)
    })

    it('uses the correct brand ribbon asset', () => {
      const wrapper = mountDecoration()

      expect(wrapper.get('img').attributes('src'))
        .toBe(ribbonImage)
    })

    it('provides the intrinsic image dimensions', () => {
      const wrapper = mountDecoration()
      const image = wrapper.get('img')

      expect(image.attributes('width')).toBe('960')
      expect(image.attributes('height')).toBe('541')
    })
  })

  describe('Accessibility', () => {
    it('hides the decoration from assistive technologies', () => {
      const wrapper = mountDecoration()

      expect(wrapper.attributes('aria-hidden'))
        .toBe('true')
    })

    it('provides an empty alternative text for the decorative image', () => {
      const wrapper = mountDecoration()

      expect(wrapper.get('img').attributes('alt'))
        .toBe('')
    })

    it('does not contain interactive elements', () => {
      const wrapper = mountDecoration()

      expect(
        wrapper.findAll(
          'a, button, input, select, textarea, [tabindex]',
        ),
      ).toHaveLength(0)
    })
  })

  describe('Performance and behavior', () => {
    it('enables lazy loading for the decorative image', () => {
      const wrapper = mountDecoration()

      expect(wrapper.get('img').attributes('loading'))
        .toBe('lazy')
    })

    it('enables asynchronous image decoding', () => {
      const wrapper = mountDecoration()

      expect(wrapper.get('img').attributes('decoding'))
        .toBe('async')
    })

    it('disables native image dragging', () => {
      const wrapper = mountDecoration()

      expect(wrapper.get('img').attributes('draggable'))
        .toBe('false')
    })
  })
})
