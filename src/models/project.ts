export type ProjectCategory =
  | 'ios'
  | 'frontend'
  | 'multiplatform'

export type ProjectContext =
  | 'personal'
  | 'professional'
  | 'academic'

export type ProjectLinkType =
  | 'github'
  | 'website'
  | 'app-store'

export interface ProjectImage {
  readonly src: string
  readonly alt: string
}

export interface ProjectLink {
  readonly type: ProjectLinkType
  readonly url: string
}

export interface Project {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly contribution: string
  readonly category: ProjectCategory
  readonly context: ProjectContext
  readonly technologies: readonly string[]
  readonly image: ProjectImage | null
  readonly links: readonly ProjectLink[]
  readonly featured: boolean
}
