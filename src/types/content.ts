import type { IconName } from '@/components/ui/icons'
import type { ProjectCategoryId } from '@/content/projectCategories'

export type Locale = 'es' | 'en'

/** Un valor con su versión en cada idioma. Si falta uno, no compila. */
export type Localized<T = string> = Record<Locale, T>

export interface Profile {
  name: string
  email: string
  location: Localized
  languages: string
  /** Solo el cargo, para los datos estructurados de schema.org. */
  jobTitle: Localized
  role: Localized
  roleLine: Localized
  stackLine: Localized
  pitch: Localized
  summary: Localized
  howIWork: Localized
  coreStack: readonly string[]
  links: { linkedin: string; github: string }
}

/** Tarjeta de icono, título y descripción: servicios y áreas de trabajo. */
export interface Highlight {
  icon: IconName
  title: Localized
  description: Localized
}

export interface SkillGroup {
  title: Localized
  skills: readonly string[]
}

export interface Experience {
  role: string
  company: string
  period: Localized
  mode: Localized
  /** Empleo actual: se destaca en la línea de tiempo. */
  current?: boolean
  achievements: readonly Localized[]
  technologies: readonly string[]
}

export interface Education {
  title: Localized
  institution: string
  period: Localized
  current?: boolean
}

export interface Certification {
  title: string
  issuer: string
  date: Localized
  url: string
}

export interface ArchitectureNode {
  title: string
  details: readonly string[]
}

export interface Project {
  id: string
  name: string
  period: Localized
  description: Localized
  categories: readonly ProjectCategoryId[]
  badge?: { label: string; emphasis?: boolean }
  highlights: readonly Localized[]
  technologies: readonly string[]
  repositoryUrl: string
  /** Diagrama de tres pasos: origen → núcleo → destino. */
  architecture?: readonly [ArchitectureNode, ArchitectureNode, ArchitectureNode]
  /** Captura o GIF. Al añadirlo aparece la pestaña de demo. */
  demo?: { src: string; alt: Localized }
}
