import { m } from 'framer-motion'
import { skillGroups } from '../data/skills'
import { ScrollTilt } from './motion/ScrollTilt'
import { Section } from './Section'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="Stacks I used."
      description="From relational database design to REST APIs, responsive interfaces and AI-assisted retrieval."
      className="border-y border-line bg-bg-elevated/70"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = group.icon
          return (
            <ScrollTilt key={group.title} tilt={12} className={i === 3 ? 'lg:col-span-2' : i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <article className="card group h-full p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(26,98,214,0.35)]">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-fg">{group.title}</h3>
                </div>
                <p className="mb-5 text-sm text-muted">{group.description}</p>
                <m.ul
                  className="flex flex-wrap gap-2"
                  aria-label={`${group.title} skills`}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.15 + i * 0.05 } } }}
                >
                  {group.items.map((item) => (
                    <m.li
                      variants={{ hidden: { opacity: 0, y: 8, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
                      key={item}
                      className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-[13px] text-fg/90 transition-colors group-hover:border-line-strong"
                    >
                      {item}
                    </m.li>
                  ))}
                </m.ul>
              </article>
            </ScrollTilt>
          )
        })}
      </div>
    </Section>
  )
}
