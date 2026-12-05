import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MapPin, UserRound } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { heroStack } from '../data/stack'
import { stats } from '../data/stats'
import { CvButton } from './CvButton'
import { StackIcons } from './StackIcons'
import { CountUp } from './motion/CountUp'
import { useTilt } from './motion/useTilt'
import { useMediaQuery } from './useMediaQuery'
import { SocialButtons } from './SocialLinks'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
})

/** Real skills from data/skills, floating around the portrait. */
const floatingChips = [
  { label: 'Laravel', className: '-left-8 top-[14%] sm:-left-12', delay: '0s' },
  { label: 'React', className: '-right-6 top-[38%] sm:-right-10 lg:-right-4 xl:-right-10', delay: '1.2s' },
  { label: 'PostgreSQL', className: '-left-6 bottom-[26%] sm:-left-14', delay: '2.1s' },
  { label: 'LLM · RAG', className: '-right-4 bottom-[10%] sm:-right-8', delay: '0.6s' },
]

export function Hero() {
  // 3D scroll: as the hero scrolls away the text drifts up and the portrait tips back in depth.
  const ref = useRef<HTMLElement>(null)
  // Only in the side-by-side layout: when stacked, it would fade and tip content that is still being read.
  const wide = useMediaQuery('(min-width: 1024px)')
  const still = useReducedMotion() || !wide
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [0, 22])
  const cardRotateZ = useTransform(scrollYProgress, [0, 1], [0, -3])
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const tilt = useTilt(8)

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pb-24"
    >
      {/* background: fine grid (parallax) + soft glows */}
      <m.div
        aria-hidden="true"
        style={still ? undefined : { y: gridY }}
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full blur-3xl motion-safe:animate-[float_9s_ease-in-out_infinite]"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />

      <div className="container-page relative grid items-center gap-10 sm:gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <m.div className="flex min-w-0 flex-col" style={still ? { y: 0, opacity: 1 } : { y: textY, opacity: textOpacity }}>
          <m.div {...fade(0)} className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {profile.position} · {profile.organizationShort}
            </span>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 transition-colors hover:border-emerald-500/60 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open for project-based &amp; freelance work
              <ArrowRight size={12} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </m.div>

          {/* phones: small portrait and name side by side, below the status badges */}
          <div className="max-md:mb-1 max-md:grid max-md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-md:items-center max-md:gap-4">
            {profile.portrait && (
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                className="card aspect-[4/5] w-full max-w-48 object-cover object-[50%_8%] md:hidden"
                width={960}
                height={1280}
              />
            )}
            <div>
              <m.h1
                {...fade(0.05)}
                className="text-2xl leading-tight font-semibold tracking-tight text-fg min-[400px]:text-3xl sm:text-4xl lg:text-[2.75rem]"
              >
                {profile.name}
              </m.h1>
              <p className="mt-2 flex items-start gap-1 text-xs text-subtle md:hidden">
                <MapPin size={13} aria-hidden="true" className="mt-px shrink-0" />
                {profile.location}
              </p>
            </div>
          </div>

          <m.p {...fade(0.15)} className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:max-w-2xl lg:max-w-xl">
            {profile.intro}{' '}
            <span className="text-fg">I also take on project-based and freelance work.</span>
          </m.p>

          <m.ul {...fade(0.25)} className="mt-6 flex flex-wrap gap-2" aria-label="Professional roles">
            {profile.roles.map((r) => (
              <li key={r} className="chip">
                {r}
              </li>
            ))}
          </m.ul>

          <m.dl
            {...fade(0.3)}
            className="mt-8 grid max-w-xl grid-cols-2 md:max-w-2xl lg:max-w-xl overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-card backdrop-blur sm:grid-cols-4"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`group relative flex flex-col px-4 py-4 transition-colors hover:bg-accent-soft ${
                  i % 2 === 1 ? 'border-l border-line' : ''
                } ${i >= 2 ? 'border-t border-line sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''}`}
              >
                <dt className="order-2 mt-1 text-xs leading-snug text-muted">{s.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-fg tabular-nums">
                  <CountUp to={s.value} />
                  {s.suffix && <span className="text-accent">{s.suffix}</span>}
                </dd>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>
            ))}
          </m.dl>

          <m.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group max-sm:w-full">
              View Projects
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <div className="grid max-sm:w-full">
              <CvButton />
            </div>
            <div className="flex w-full items-center gap-2 sm:ml-1 sm:w-auto">
              <SocialButtons size={17} />
            </div>
          </m.div>

          {/* the large portrait card is hidden on phones, so the tech stack is repeated here */}
          <div className="mt-6 md:hidden">
            <StackIcons icons={heroStack} />
          </div>
        </m.div>

        {/* portrait: entrance, scroll-driven 3D tip, and mouse tilt */}
        <m.div
          initial={{ opacity: 0, y: 30, rotateY: -18 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm max-md:hidden"
          style={{ perspective: 1200 }}
        >
          <m.div
            style={
              still
                ? { y: 0, rotateX: 0, rotateZ: 0, scale: 1 }
                : { y: cardY, rotateX: cardRotateX, rotateZ: cardRotateZ, scale: cardScale, transformOrigin: '50% 0%' }
            }
          >
            <m.div {...tilt.handlers} style={tilt.style} className="relative">
              {floatingChips.map((c) => (
                <span
                  key={c.label}
                  aria-hidden="true"
                  className={`absolute z-10 hidden rounded-lg border border-line bg-surface/95 px-2.5 py-1.5 font-mono text-[11px] font-medium text-fg shadow-card backdrop-blur motion-safe:animate-[float_5s_ease-in-out_infinite] sm:block ${c.className}`}
                  style={{ animationDelay: c.delay }}
                >
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                  {c.label}
                </span>
              ))}

              <div className="card relative overflow-hidden p-3">
                <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-surface-2">
                  {profile.portrait ? (
                    <img
                      src={profile.portrait}
                      alt={`Portrait of ${profile.name}`}
                      className="h-full w-full object-cover object-[50%_8%]"
                      width={960}
                      height={1280}
                      fetchPriority="high"
                    />
                  ) : (
                    <div className="bg-grid flex h-full w-full flex-col items-center justify-center gap-3 text-subtle">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-line-strong bg-surface">
                        <UserRound size={34} aria-hidden="true" />
                      </div>
                      <p className="font-mono text-[11px] tracking-wider uppercase">Portrait placeholder</p>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 pt-4 pb-1">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-fg">{profile.shortName}</p>
                    <p className="truncate text-xs text-muted">{profile.unit}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-subtle">
                    <MapPin size={13} aria-hidden="true" />
                    {profile.location}
                  </span>
                </div>
              </div>
            </m.div>

            <StackIcons icons={heroStack} />
          </m.div>
        </m.div>
      </div>
    </section>
  )
}
