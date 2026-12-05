import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useRef } from 'react'
import { experience } from '../data/experience'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Experience() {
  // The accent line "draws" down the timeline as you scroll through it.
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 })

  return (
    <Section
      id="experience"
      eyebrow="Professional Experience"
      title="My work experience."
      description="Software development at DA-PhilRice, alongside teaching programming at NEUST."
    >
      <ol ref={ref} className="relative max-w-3xl">
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-[19.5px] w-px sm:left-[25.5px] bg-line-strong" />
        <m.span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[19px] w-[2px] sm:left-[25px] origin-top rounded-full bg-linear-to-b from-accent to-sky-400"
          style={reduce ? undefined : { scaleY }}
        />
        {experience.map((item, i) => (
          <Reveal as="li" key={`${item.role}-${i}`} delay={i * 0.08} className="relative pb-10 pl-14 last:pb-0 sm:pb-12 sm:pl-[4.75rem]">
            <span
              className={`absolute -top-2.5 left-0 z-10 flex h-10 w-10 sm:h-[52px] sm:w-[52px] items-center justify-center overflow-hidden rounded-full border-2 shadow-card ${
                item.logo ? 'bg-white' : 'bg-surface'
              } ${item.current ? 'border-accent ring-4 ring-accent/15' : 'border-line-strong'}`}
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={`${item.organization} logo`}
                  width={52}
                  height={52}
                  loading="lazy"
                  className="h-full w-full object-contain p-0.5"
                />
              ) : item.kind === 'teaching' ? (
                <GraduationCap size={17} aria-hidden="true" className="text-subtle" />
              ) : (
                <Briefcase size={16} aria-hidden="true" className="text-subtle" />
              )}
            </span>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold text-fg">{item.role}</h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                  item.current ? 'border-accent/40 text-accent' : 'border-line text-subtle'
                }`}
              >
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">
              {item.organization}
              {item.unit && <span className="text-subtle"> · {item.unit}</span>}
            </p>
            <p className="mt-4 leading-relaxed text-muted">{item.summary}</p>
            {item.highlights.length > 0 && (
              <ul className="mt-4 space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
            {item.technologies && item.technologies.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Technologies used as ${item.role}`}>
                {item.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
