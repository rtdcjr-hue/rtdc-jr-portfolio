import { m, useMotionTemplate } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/types'
import { useTilt } from './motion/useTilt'
import { ConfidentialBadge, OwnershipBadge } from './OwnershipBadge'
import { ProjectImage } from './ProjectImage'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
  featured?: boolean
}

export function ProjectCard({ project, onOpen, featured = false }: ProjectCardProps) {
  const tilt = useTilt(featured ? 3 : 6)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${tilt.glowX} ${tilt.glowY}, var(--glow), transparent 60%)`

  return (
    <m.article
      {...tilt.handlers}
      style={tilt.style}
      className={`card group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_20px_50px_-24px_rgba(26,98,214,0.35)] ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      {/* cursor-following highlight */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />

      <div
        className={`relative shrink-0 overflow-hidden border-line bg-surface-2 ${
          featured ? 'aspect-[2/1] border-b md:aspect-auto md:w-[55%] md:border-r md:border-b-0' : 'aspect-[2/1] border-b md:aspect-[16/10]'
        }`}
      >
        <ProjectImage project={project} className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" large={featured} />
        {(project.ownership || project.confidential) && (
          <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1.5">
            {project.ownership && <OwnershipBadge ownership={project.ownership} />}
            {project.confidential && <ConfidentialBadge />}
          </div>
        )}
      </div>

      <div className={`relative z-20 flex flex-1 flex-col ${featured ? 'p-4 sm:p-8' : 'p-4 sm:p-6'}`}>
        <p className="mb-1 font-mono text-[10px] md:mb-2 md:text-[11px] font-medium tracking-wider text-accent uppercase">{project.category}</p>
        <h3 className={`font-semibold tracking-tight text-fg ${featured ? 'text-lg md:text-2xl' : 'text-base md:text-lg'}`}>{project.title}</h3>
        {project.subtitle && <p className="mt-0.5 text-xs text-subtle md:text-sm">{project.subtitle}</p>}
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted md:mt-3 md:line-clamp-3 md:text-sm">{project.summary}</p>

        <div className="mt-auto pt-3 md:pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent"
            aria-haspopup="dialog"
          >
            View details
            <span className="sr-only"> for {project.title}</span>
            <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </m.article>
  )
}
