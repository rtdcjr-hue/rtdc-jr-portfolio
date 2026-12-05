import type { LucideIcon } from 'lucide-react'

export interface SocialLinks {
  linkedin: string
  facebook: string
  instagram: string
}

export interface Profile {
  name: string
  shortName: string
  initials: string
  title: string
  roles: string[]
  position: string
  organization: string
  organizationShort: string
  unit: string
  location: string
  email: string
  socials: SocialLinks
  /** Path to your resume inside /public. */
  cvFile: string
  /** Imported image URLs (see src/assets). Set portrait to null to show a placeholder. */
  portrait: string | null
  avatar: string
  intro: string
  about: string[]
  focusAreas: { title: string; description: string }[]
}

export type ProjectCategoryGroup = 'systems' | 'ai-data' | 'detection' | 'academic'
export type MockupKind = 'web' | 'dashboard' | 'table' | 'chat' | 'scan' | 'mobile'

/** 'philrice': built for and owned by DA-PhilRice. 'for-sale': available for purchase. */
export type ProjectOwnership = 'philrice' | 'for-sale'

export interface Project {
  id: string
  title: string
  /** Optional long form of the name, shown under the title. */
  subtitle?: string
  category: string
  group: ProjectCategoryGroup
  /** Wide card at the top of the "All" view. */
  featured?: boolean
  /** Shows an "Owned by PhilRice" or "For Sale" badge. */
  ownership?: ProjectOwnership
  /** Shows a "Confidential" badge; screenshots and internal details are withheld. */
  confidential?: boolean
  /** Illustrated placeholder style used until `image` is set. */
  mockup?: MockupKind
  icon: LucideIcon
  summary: string
  /** Optional longer description shown in the details modal. Falls back to summary. */
  description?: string
  role: string
  /** Leave empty until the stack is confirmed; the UI hides the section. */
  technologies: string[]
  /** Confirmed features only. Leave empty if not yet documented. */
  features: string[]
  /** Optional note shown in the details modal (e.g. scope or data handling). */
  note?: string
  /** Imported screenshot from src/assets/projects (or a path inside /public), or omit for a placeholder. */
  image?: string
  imageAlt?: string
  /** Optional public links. Omit if the system is internal. */
  links?: { label: string; url: string }[]
}

export interface SkillGroup {
  title: string
  icon: LucideIcon
  description: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  organization: string
  unit?: string
  /** Free text. Only use dates you can verify, e.g. "Aug 2022 – Mar 2025". */
  period: string
  current?: boolean
  summary: string
  highlights: string[]
  technologies?: string[]
  /** 'teaching' shows a graduation-cap icon instead of a briefcase (used when no logo). */
  kind?: 'work' | 'teaching'
  /** Imported organization logo (see src/assets/logos), shown as the timeline marker. */
  logo?: string
}

export interface Education {
  degree: string
  /** Shown as written, e.g. "Major in …" or "Specialization in …". */
  specialization?: string
  institution: string
  status: string
  period?: string
  details?: string[]
  /** Imported institution logo (see src/assets/logos). */
  logo?: string
}

export interface Certification {
  name: string
  issuer?: string
  year?: string
}
