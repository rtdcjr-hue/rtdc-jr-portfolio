import { m } from 'framer-motion'
import { ArrowRight, CircleCheck, Handshake, MessageSquare, Tag } from 'lucide-react'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { InquireButton } from './InquireButton'
import { ScrollTilt } from './motion/ScrollTilt'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Services() {
  const forSale = projects.filter((p) => p.ownership === 'for-sale')

  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Freelance services for students, businesses and organizations."
      description="Capstone support, custom systems and digital solutions, built with the same practices I use on production systems."
      className="border-y border-line bg-bg-elevated/70"
    >
      {/* freelance availability banner */}
      <Reveal className="mb-10">
        <div className="card relative flex flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
          />
          <div className="relative flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-[0_8px_20px_-8px_var(--accent)]">
              <Handshake size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="flex items-center gap-2 text-base font-semibold text-fg">
                Available for freelance work
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              </p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                Remote and project-based engagements. Tell me what you need and I'll reply with a plan, timeline and quote.
              </p>
            </div>
          </div>
          <a href="#contact" className="btn-primary group relative shrink-0">
            Start a project
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <ScrollTilt key={s.title} tilt={12}>
              <article className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_-24px_rgba(26,98,214,0.35)]">
                {/* phones: icon, title and number on one row; larger screens: title on its own row */}
                <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 md:grid-cols-[1fr_auto] md:gap-y-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line md:justify-self-start bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-fg md:order-last md:col-span-2 md:text-lg">{s.title}</h3>
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted md:mt-2">{s.description}</p>
                <m.ul
                  className="mt-5 space-y-2.5"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
                >
                  {s.items.map((item) => (
                    <m.li
                      key={item}
                      variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CircleCheck size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </m.li>
                  ))}
                </m.ul>
                <div className="mt-auto pt-6">
                  <InquireButton
                    topic={s.title}
                    className="inline-flex items-center gap-1.5 text-sm font-medium pointer-coarse:min-h-11 text-fg transition-colors hover:text-accent"
                  >
                    <MessageSquare size={15} aria-hidden="true" />
                    Inquire
                    <span className="sr-only"> about {s.title}</span>
                  </InquireButton>
                </div>
              </article>
            </ScrollTilt>
          )
        })}
      </div>

      {/* ready-made systems, driven by ownership: 'for-sale' in data/projects.ts */}
      {forSale.length > 0 && (
        <Reveal className="mt-10">
          <div className="card p-4 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                  <Tag size={18} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  Ready-made systems for sale
                </h3>
                <p className="mt-1 text-sm text-muted">Complete systems that can be customized and deployed for your organization.</p>
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {forSale.map((p) => {
                const Icon = p.icon
                return (
                  <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-bg-elevated p-4 min-[480px]:flex-nowrap sm:flex-wrap lg:flex-nowrap">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-fg">{p.title}</p>
                      {p.technologies.length > 0 && <p className="mt-0.5 line-clamp-2 font-mono text-xs text-subtle">{p.technologies.join(' · ')}</p>}
                    </div>
                    <InquireButton
                      topic={p.title}
                      className="w-full shrink-0 rounded-lg bg-emerald-600 px-3 py-2 pointer-coarse:min-h-11 min-[480px]:w-auto sm:w-full lg:w-auto text-xs font-medium text-white transition-colors hover:bg-emerald-700"
                    >
                      Inquire<span className="sr-only"> about {p.title}</span>
                    </InquireButton>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
