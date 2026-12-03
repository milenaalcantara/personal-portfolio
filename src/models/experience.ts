export interface ExperiencePeriod {
  readonly start: string
  readonly end: string | null
}

export interface Experience {
  readonly id: string
  readonly company: string
  readonly role: string
  readonly period: ExperiencePeriod
  readonly description: string
  readonly technologies: readonly string[]
}
