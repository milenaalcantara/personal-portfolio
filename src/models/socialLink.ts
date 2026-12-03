import type { IconDefinition } from '@fortawesome/fontawesome-common-types'

export type SocialLinkId =
  | 'linkedin'
  | 'github'
  | 'email'

export interface SocialLink {
  readonly id: SocialLinkId
  readonly name: string
  readonly url: string
  readonly icon: IconDefinition
  readonly external: boolean
}
