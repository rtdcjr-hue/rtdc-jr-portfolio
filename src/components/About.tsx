import { Building2, Database, Sparkles, Workflow } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Section } from './Section'

const focusIcons = [Building2, Database, Sparkles, Workflow]

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Software for organizations that run on data.">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <dl className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="border-l-2 border-accent pl-4">
              <dt className="text-xs tracking-wide text-subtle uppercase">Current role</dt>
              <dd className="mt-1 text-sm font-medium text-fg">{profile.position}</dd>
            </div>
            <div className="border-l-2 border-line-strong pl-4">
              <dt className="text-xs tracking-wide text-subtle uppercase">Organization</dt>
              <dd className="mt-1 text-sm font-medium text-fg">
                {profile.organizationShort} · {profile.unit}
              </dd>
            </div>
          </dl>

        </Reveal>

        <ul className="self-start grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {profile.focusAreas.map((area, i) => {
            const Icon = focusIcons[i % focusIcons.length]
            return (
              <Reveal
                as="li"
                key={area.title}
                delay={i * 0.05}
                className="card h-full p-5 transition-colors hover:border-line-strong"
              >
                <Icon size={18} className="mb-3 text-accent" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-fg">{area.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{area.description}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
