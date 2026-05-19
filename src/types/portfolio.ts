export type Locale = 'pt-BR' | 'en'

export type LocalizedText = Record<Locale, string>

export interface NavigationItem {
  labelKey: string
  href: string
}

export interface Profile {
  name: string
  headline: string
  image?: string
  location: LocalizedText
  availability: LocalizedText
  summary: LocalizedText
  extendedSummary: LocalizedText[]
  focusAreas: LocalizedText[]
  operatingContexts: LocalizedText[]
  stack: string[]
  highlights: LocalizedText[]
}

export interface Experience {
  company: string
  role: LocalizedText
  period: LocalizedText
  stack: string[]
  description: LocalizedText
  highlights: LocalizedText[]
}

export interface Project {
  slug: string
  title: string
  type: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  stack: string[]
  highlights: LocalizedText[]
  images: ProjectImage[]
  repositoryUrl?: string
}

export interface ProjectImage {
  src?: string
  alt: LocalizedText
  caption: LocalizedText
}

export interface StackGroup {
  title: LocalizedText
  items: string[]
}

export interface Certification {
  title: LocalizedText
  provider: 'Alura' | 'Udemy' | 'AWS Academy'
  category: LocalizedText
  image: string
}

export interface Contribution {
  title: LocalizedText
  description: LocalizedText
}

export type ContactKind = 'email' | 'whatsapp' | 'instagram' | 'linkedin' | 'github' | 'resume'

export interface ContactChannel {
  kind: ContactKind
  labelKey: string
  value: string
  href?: string
  isExternal?: boolean
  isPlaceholder?: boolean
}
