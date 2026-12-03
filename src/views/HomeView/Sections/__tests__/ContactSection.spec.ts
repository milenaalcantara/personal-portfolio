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

import ContactSection from '../ContactSection.vue'
import ContactContent from '../Contact/ContactContent.vue'
import ContactDecoration from '../Contact/ContactDecoration.vue'

enableAutoUnmount(afterEach)

describe('ContactSection', () => {
  function mountSection() {
    return mount(ContactSection)
  }

  it('renders the contact section', () => {
    const wrapper = mountSection()

    expect(
      wrapper.find('section#contact').exists(),
    ).toBe(true)
  })

  it('provides an accessible section label', () => {
    const wrapper = mountSection()

    expect(
      wrapper.get('section').attributes('aria-labelledby'),
    ).toBe('contact-title')
  })

  it('associates the section with an existing heading', () => {
    const wrapper = mountSection()

    const headingId = wrapper
      .get('section')
      .attributes('aria-labelledby')

    expect(
      wrapper.find(`h2#${headingId}`).exists(),
    ).toBe(true)
  })

  it('renders the contact content component', () => {
    const wrapper = mountSection()

    expect(
      wrapper.findAllComponents(ContactContent),
    ).toHaveLength(1)
  })

  it('renders the contact decoration component', () => {
    const wrapper = mountSection()

    expect(
      wrapper.findAllComponents(ContactDecoration),
    ).toHaveLength(1)
  })

  it('renders a single secondary heading', () => {
    const wrapper = mountSection()

    expect(wrapper.findAll('h2')).toHaveLength(1)
    expect(wrapper.findAll('h1')).toHaveLength(0)
  })

  it('renders the content before the decoration', () => {
    const wrapper = mountSection()

    const content = wrapper
      .getComponent(ContactContent)
      .element

    const decoration = wrapper
      .getComponent(ContactDecoration)
      .element

    expect(
      content.compareDocumentPosition(decoration) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })
})
