import { AnimatePresence, m } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { projectGroups, projects } from '../data/projects'
import type { Project, ProjectCategoryGroup } from '../data/types'
import { ScrollTilt } from './motion/ScrollTilt'
import { ProjectCard } from './ProjectCard'
import { ProjectDetails } from './ProjectDetails'
import { Reveal } from './Reveal'
import { Section } from './Section'

type Filter = 'all' | 'for-sale' | ProjectCategoryGroup

/** Grid cards shown on phones before "Show more". */
const PHONE_LIMIT = 4

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [expanded, setExpanded] = useState(false)
  const close = useCallback(() => setSelected(null), [])

  const tabs = useMemo(
    () => [
      { id: 'all' as Filter, label: 'All', count: projects.length },
      ...projectGroups.map((g) => ({ id: g.id as Filter, label: g.label, count: projects.filter((p) => p.group === g.id).length })),
      { id: 'for-sale' as Filter, label: 'For Sale', count: projects.filter((p) => p.ownership === 'for-sale').length },
    ],
    [],
  )

  const featured = filter === 'all' ? projects.filter((p) => p.featured) : []
  const grid =
    filter === 'all'
      ? projects.filter((p) => !p.featured)
      : filter === 'for-sale'
        ? projects.filter((p) => p.ownership === 'for-sale')
        : projects.filter((p) => p.group === filter)

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="My projects."
      description="Information systems, data platforms, AI-assisted applications and earlier academic work."
    >
      <Reveal>
        <div role="tablist" aria-label="Filter projects by category" className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0">
          {tabs.map((t) => {
            const active = filter === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="project-grid"
                onClick={() => {
                  setFilter(t.id)
                  setExpanded(false)
                }}
                className={`shrink-0 rounded-full border px-4 py-2 pointer-coarse:min-h-11 text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'border-accent bg-accent text-white shadow-[0_8px_20px_-10px_var(--accent)]'
                    : 'border-line bg-surface text-muted hover:-translate-y-0.5 hover:border-line-strong hover:text-fg'
                }`}
              >
                <span>
                  {t.label} <span className={active ? 'text-white/75' : 'text-subtle'}>{t.count}</span>
                </span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <div id="project-grid" role="tabpanel">
        <AnimatePresence mode="wait">
          <m.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-5 sm:space-y-6"
          >
            {featured.map((p) => (
              <ScrollTilt key={p.id} tilt={12}>
                <ProjectCard project={p} onOpen={setSelected} featured />
              </ScrollTilt>
            ))}
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {grid.map((p, i) => (
                <ScrollTilt key={p.id} className={!expanded && i >= PHONE_LIMIT ? 'max-md:hidden' : ''}>
                  <ProjectCard project={p} onOpen={setSelected} />
                </ScrollTilt>
              ))}
            </div>
            {!expanded && grid.length > PHONE_LIMIT && (
              <button type="button" onClick={() => setExpanded(true)} className="btn-secondary w-full md:hidden">
                Show {grid.length - PHONE_LIMIT} more
              </button>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      <ProjectDetails project={selected} onClose={close} />
    </Section>
  )
}
