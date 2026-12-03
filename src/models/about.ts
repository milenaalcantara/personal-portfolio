import type { IconDefinition } from '@fortawesome/fontawesome-common-types'

export interface AboutHighlight {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly icon: IconDefinition
}

export interface AboutContent {
  readonly eyebrow: string
  readonly title: string
  readonly paragraphs: readonly string[]
  readonly highlights: readonly AboutHighlight[]
}
