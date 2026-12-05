import { AnimatePresence, m } from 'framer-motion'
import { Building2, CircleCheck, ExternalLink, Info, Lock, MessageSquare, Tag, UserRound, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../data/types'
import { InquireButton } from './InquireButton'
import { ConfidentialBadge, OwnershipBadge } from './OwnershipBadge'
import { ProjectImage } from './ProjectImage'

interface ProjectDetailsProps {
  project: Project | null
  onClose: () => void
}

/** Accessible modal with project details. Escape / backdrop click closes; focus is trapped and restored. */
export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <m.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-2xl sm:rounded-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 items-center justify-center rounded-lg border border-line bg-surface/90 text-muted backdrop-blur transition-colors hover:text-fg"
              aria-label="Close project details"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="overflow-y-auto overscroll-contain">
              <div className="aspect-[16/8] border-b border-line bg-surface-2">
                <ProjectImage project={project} large />
              </div>

              <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8">
                <p className="mb-2 font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                  {project.category}
                </p>
                {(project.ownership || project.confidential) && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {project.ownership && <OwnershipBadge ownership={project.ownership} />}
                    {project.confidential && <ConfidentialBadge />}
                  </div>
                )}
                <h2 id="project-dialog-title" className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                  {project.title}
                </h2>
                {project.subtitle && <p className="mt-1 text-base text-subtle">{project.subtitle}</p>}

                <p className="mt-5 leading-relaxed text-muted">{project.description ?? project.summary}</p>

                <dl className="mt-6 grid gap-4 rounded-xl border border-line bg-bg-elevated p-4 sm:grid-cols-2">
                  <div>
                    <dt className="flex items-center gap-1.5 text-xs tracking-wide text-subtle uppercase">
                      <UserRound size={13} aria-hidden="true" /> My role
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-fg">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-subtle uppercase">Technology stack</dt>
                    <dd className="mt-1 text-sm text-fg">
                      {project.technologies.length > 0 ? (
                        <ul className="flex flex-wrap gap-1.5">
                          {project.technologies.map((t) => (
                            <li key={t} className="chip text-fg">
                              {t}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-subtle">To be added</span>
                      )}
                    </dd>
                  </div>
                </dl>

                {project.confidential && (
                  <p className="mt-5 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-50 p-4 text-sm leading-relaxed text-fg dark:bg-amber-950/40">
                    <Lock size={18} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    This project is confidential. Screenshots, data and internal details are withheld; only a general
                    description is shown here.
                  </p>
                )}

                {project.ownership === 'philrice' && (
                  <p className="mt-5 flex gap-3 rounded-xl border border-line bg-bg-elevated p-4 text-sm leading-relaxed text-muted">
                    <Building2 size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    This system is owned by DA-PhilRice. I developed it as part of my work at the institute, and it is
                    shown here as a portfolio piece. It is not available for sale or redistribution.
                  </p>
                )}

                {project.ownership === 'for-sale' && (
                  <div className="mt-5 flex flex-col gap-4 rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:bg-emerald-950/40">
                    <p className="flex gap-3 text-sm leading-relaxed text-fg">
                      <Tag size={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      This system is available for purchase. Contact me for a demo, pricing and deployment.
                    </p>
                    <InquireButton
                      topic={project.title}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageSquare size={15} aria-hidden="true" />
                      Inquire about this system
                    </InquireButton>
                  </div>
                )}

                {project.note && (
                  <p className="mt-5 flex gap-3 rounded-xl border border-accent/30 bg-accent-soft p-4 text-sm leading-relaxed text-fg">
                    <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {project.note}
                  </p>
                )}

                <h3 className="mt-8 mb-4 text-sm font-semibold tracking-wide text-fg uppercase">Key features</h3>
                {project.features.length > 0 ? (
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                        <CircleCheck size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-subtle">Detailed feature documentation will be added soon.</p>
                )}

                {project.links && project.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        {l.label}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
