import { projects } from './projects'
import { skillGroups } from './skills'

/** First day of professional software work (Computer Programmer I, DA-PhilRice). */
const CAREER_START = new Date(2022, 7, 1) // Aug 2022 (months are 0-based)

/** Systems currently managed and maintained (from the resume). Update when it changes. */
const SYSTEMS_MANAGED = 5

const yearsOfExperience = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000))
const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0)

export interface Stat {
  value: number
  suffix?: string
  label: string
}

/**
 * Hero statistics. Values are computed from the site's own data, so they stay
 * correct as you add projects or skills: nothing here is a made-up number.
 */
export const stats: Stat[] = [
  { value: projects.length, label: 'Projects developed' },
  { value: yearsOfExperience, suffix: '+', label: 'Years of experience' },
  { value: SYSTEMS_MANAGED, label: 'Systems currently managed' },
  { value: Math.floor(skillCount / 10) * 10, suffix: '+', label: 'Skills & tools' },
]
