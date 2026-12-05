import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/education'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & Certifications"
      title="Grounded in data science and IT."
      className="border-y border-line bg-bg-elevated"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.05}>
              <article className="card p-6 sm:p-7">
                {e.logo ? (
                  <img
                    src={e.logo}
                    alt={`${e.institution} logo`}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="mb-5 h-14 w-14 rounded-full border border-line bg-white object-contain p-1 shadow-card"
                  />
                ) : (
                  <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-accent-soft text-accent">
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                )}
                <h3 className="text-lg font-semibold text-fg">{e.degree}</h3>
                {e.specialization && <p className="mt-1 text-sm text-muted">{e.specialization}</p>}
                <p className="mt-1 text-sm text-subtle">{e.institution}</p>
                {e.period && <p className="mt-1 font-mono text-xs text-subtle">{e.period}</p>}
                {e.details && e.details.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-muted">
                    {e.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {e.status}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} className="self-start">
          <article className="card p-6 sm:p-7">
            <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-wide text-fg uppercase">
              <Award size={16} className="text-accent" aria-hidden="true" />
              Certifications & Eligibility
            </h3>
            <ul className="divide-y divide-line">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-fg">{c.name}</p>
                    {c.issuer && <p className="mt-0.5 text-xs text-subtle">{c.issuer}</p>}
                  </div>
                  {c.year && <span className="font-mono text-xs text-subtle">{c.year}</span>}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}
