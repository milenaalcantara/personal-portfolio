import type { IconDefinition } from '@fortawesome/fontawesome-common-types'

export interface Skill {
  readonly id: string
  readonly name: string
}

export interface SkillGroup {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly icon: IconDefinition
  readonly skills: readonly Skill[]
}
