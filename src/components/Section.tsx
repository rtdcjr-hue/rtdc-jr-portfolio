import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-14 sm:py-20 lg:py-28 ${className}`}>
      <div className="container-page">
        <Reveal className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-3 font-mono text-xs font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
          <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-balance text-fg min-[400px]:text-3xl sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
