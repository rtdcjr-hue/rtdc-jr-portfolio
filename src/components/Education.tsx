import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/education'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & Certifications"
      title="My Educations."
      className="border-y border-line bg-bg-elevated/70"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.05}>
              {/* phones: logo sits beside the school name, with everything else below */}
              <article className="card p-5 max-md:grid max-md:grid-cols-[auto_minmax(0,1fr)] max-md:gap-x-3 sm:p-7 max-md:[&>*]:col-span-2">
                {e.logo ? (
                  <img
                    src={e.logo}
                    alt={`${e.institution} logo`}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="mb-4 h-12 w-12 rounded-full border border-line bg-white object-contain p-1 shadow-card max-md:col-span-1! max-md:row-start-1 md:mb-5 md:h-14 md:w-14"
                  />
                ) : (
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-accent-soft text-accent max-md:col-span-1! max-md:row-start-1 md:mb-5 md:h-10 md:w-10">
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                )}
                <h3 className="text-lg font-semibold text-fg">{e.degree}</h3>
                {e.specialization && <p className="mt-1 text-sm text-muted">{e.specialization}</p>}
                <p className="mt-1 text-sm text-subtle max-md:col-span-1! max-md:col-start-2 max-md:row-start-1 max-md:mt-0 max-md:mb-4 max-md:self-center max-md:font-medium max-md:text-fg">
                  {e.institution}
                </p>
                {e.period && <p className="mt-1 font-mono text-xs text-subtle">{e.period}</p>}
                {e.details && e.details.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-muted">
                    {e.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-5 inline-flex justify-self-start items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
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
