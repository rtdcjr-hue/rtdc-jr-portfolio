import { ImageIcon, Lock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { asset } from '../data/profile'
import type { MockupKind, Project } from '../data/types'

interface ProjectImageProps {
  project: Project
  className?: string
  large?: boolean
}

/**
 * Real screenshot when project.image is set. Otherwise an abstract, clearly
 * labeled illustration whose layout hints at the kind of system (dashboard,
 * table, chat, detection, mobile, website). It is not a fake screenshot.
 */
export function ProjectImage({ project, className = '', large = false }: ProjectImageProps) {
  if (project.image) {
    // Imported images (src/assets) are already full URLs; plain paths point into /public.
    const src = /^(data:|blob:|https?:|\/)/.test(project.image) ? project.image : asset(project.image)
    const alt = project.imageAlt ?? `Screenshot of ${project.title}`

    // Portrait phone screenshots: show the whole screen inside a phone frame instead of cropping it.
    if (project.mockup === 'mobile') {
      return (
        <div className={`bg-grid relative flex h-full w-full items-end justify-center overflow-hidden px-[9%] pt-[7%] ${className}`}>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: 'radial-gradient(70% 80% at 50% 30%, var(--glow), transparent 70%)' }}
          />
          <div className="relative h-full overflow-hidden rounded-t-[1.4rem] border-[5px] border-b-0 border-slate-800 bg-white shadow-card">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              width={372}
              height={804}
              className={`block h-auto ${large ? 'w-[240px]' : 'w-[170px]'}`}
            />
          </div>
        </div>
      )
    }

    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  }

  const Icon = project.icon
  const kind = project.mockup ?? 'web'
  const seed = hash(project.id)
  // Each project gets its own hue (blues/teals/indigos only) so cards look distinct.
  const hue = { '--accent': palette[seed % palette.length] } as CSSProperties

  return (
    <div
      role="img"
      aria-label={`Illustration placeholder for ${project.title}; ${project.confidential ? 'screenshot withheld (confidential)' : 'screenshot coming soon'}`}
      className={`bg-grid relative h-full w-full overflow-hidden ${className}`}
      style={hue}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(70% 80% at 50% 30%, var(--glow), transparent 70%)' }}
      />
      <div aria-hidden="true" className="absolute inset-0 flex items-end justify-center px-[9%] pt-[11%]">
        {kind === 'mobile' ? <Phone /> : <Window kind={kind} seed={seed} icon={Icon} />}
      </div>

      {/* project icon badge */}
      <span
        aria-hidden="true"
        className={`absolute top-3 left-3 flex items-center justify-center rounded-xl border border-line-strong bg-surface text-accent shadow-card ${
          large ? 'h-11 w-11' : 'h-9 w-9'
        }`}
      >
        <Icon size={large ? 20 : 17} />
      </span>
      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-line bg-surface/90 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-subtle uppercase backdrop-blur">
        {project.confidential ? (
          <>
            <Lock size={10} aria-hidden="true" /> Confidential
          </>
        ) : (
          <>
            <ImageIcon size={10} aria-hidden="true" /> Screenshot soon
          </>
        )}
      </span>
    </div>
  )
}

/* ---------- abstract mockups (pure CSS, no images) ---------- */

const palette = ['#1a62d6', '#0891b2', '#4f46e5', '#0d9488', '#7c3aed', '#0284c7']

/** Small stable hash so each project id always produces the same illustration. */
function hash(str: string) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  return h >>> 0
}
const pick = (seed: number, i: number, min: number, max: number) => min + (((seed >>> (i % 24)) + i * 37) % (max - min))

const bar = 'rounded-sm bg-line-strong/70'
const accentBar = 'rounded-sm bg-accent/70'

function Window({ kind, seed, icon }: { kind: Exclude<MockupKind, 'mobile'>; seed: number; icon: LucideIcon }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-t-lg border border-b-0 border-line-strong bg-surface/85 shadow-card">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f87171]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]/70" />
        <span className="ml-3 h-1.5 w-1/3 rounded-full bg-line" />
      </div>
      <div className="flex min-h-0 flex-1">
        {kind !== 'chat' && kind !== 'scan' && (
          <div className="hidden w-[18%] shrink-0 flex-col gap-1.5 border-r border-line p-2 sm:flex">
            <span className={`h-1.5 w-3/4 ${accentBar}`} />
            <span className={`h-1.5 w-full ${bar}`} />
            <span className={`h-1.5 w-2/3 ${bar}`} />
            <span className={`h-1.5 w-5/6 ${bar}`} />
          </div>
        )}
        <div className="min-w-0 flex-1 p-3">{body(kind, seed, icon)}</div>
      </div>
    </div>
  )
}

function body(kind: Exclude<MockupKind, 'mobile'>, seed: number, Icon: LucideIcon): ReactNode {
  switch (kind) {
    case 'web':
      return (
    <div className="flex h-full flex-col gap-2">
      <div className="rounded-md bg-accent-soft p-2.5">
        <span className={`block h-2 w-1/2 ${accentBar}`} />
        <span className={`mt-1.5 block h-1.5 w-3/4 ${bar}`} />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-line p-1.5">
            <span className="block h-1/2 rounded-sm bg-surface-2" />
            <span className={`mt-1.5 block h-1 w-3/4 ${bar}`} />
          </div>
        ))}
      </div>
    </div>
      )
    case 'dashboard':
      return (
    <div className="flex h-full flex-col gap-2">
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-line p-1.5">
            <span className={`block h-1 w-1/2 ${bar}`} />
            <span className={`mt-1 block h-2 w-3/4 ${i === 0 ? accentBar : bar}`} />
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1.5 rounded-md border border-line p-2">
        {Array.from({ length: 8 }, (_, i) => pick(seed, i, 25, 95)).map((h, i) => (
          <span key={i} className={`flex-1 ${(i + seed) % 3 === 0 ? accentBar : bar}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
      )
    case 'table':
      return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex gap-2">
        <span className="h-3 flex-1 rounded-sm border border-line" />
        <span className={`h-3 w-10 ${accentBar}`} />
      </div>
      <div className="flex-1 overflow-hidden rounded-md border border-line">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <div key={r} className={`flex gap-2 border-b border-line px-2 py-1.5 last:border-0 ${r === 0 ? 'bg-surface-2' : ''}`}>
            <span className={`h-1 ${r === 0 ? accentBar : bar}`} style={{ width: `${pick(seed, r, 15, 35)}%` }} />
            <span className={`h-1 ${bar}`} style={{ width: `${pick(seed, r + 7, 20, 40)}%` }} />
            <span className={`h-1 ${(r + seed) % 4 === 0 ? accentBar : bar}`} style={{ width: `${pick(seed, r + 13, 10, 25)}%` }} />
          </div>
        ))}
      </div>
    </div>
      )
    case 'chat':
      return (
    <div className="flex h-full flex-col justify-end gap-2">
      <span className="ml-auto block h-4 w-1/2 rounded-lg rounded-br-sm bg-accent/70" />
      <div className="w-3/4 rounded-lg rounded-bl-sm border border-line bg-surface-2 p-2">
        <span className={`block h-1 w-full ${bar}`} />
        <span className={`mt-1 block h-1 w-2/3 ${bar}`} />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-1.5 rounded-sm bg-line" />
          ))}
        </div>
      </div>
      <span className="ml-auto block h-4 w-1/3 rounded-lg rounded-br-sm bg-accent/50" />
      <div className="flex gap-2 rounded-full border border-line px-2 py-1.5">
        <span className={`h-1 flex-1 self-center ${bar}`} />
        <span className="h-2 w-2 rounded-full bg-accent/70" />
      </div>
    </div>
      )
    case 'scan':
      return (
    <div className="relative flex h-full items-center justify-center rounded-md bg-surface-2">
      <div className="relative h-[70%] w-[55%]">
        {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map(
          (c) => (
            <span key={c} className={`absolute h-3 w-3 border-accent ${c}`} />
          ),
        )}
        <span className="absolute inset-x-0 top-[8%] h-px bg-accent/60 shadow-[0_0_8px_var(--accent)] motion-safe:animate-[scan_2.8s_ease-in-out_infinite]" />
        <Icon className="absolute top-1/2 left-1/2 h-1/3 w-1/3 -translate-x-1/2 -translate-y-1/2 text-accent/50" strokeWidth={1.25} />
        <span className="absolute top-2 left-1/2 -translate-x-1/2 rounded bg-accent/80 px-1 font-mono text-[7px] text-white">detected</span>
      </div>
    </div>
      )
  }
}

function Phone() {
  return (
    <div className="flex h-full w-[32%] flex-col overflow-hidden rounded-t-2xl border-2 border-b-0 border-line-strong bg-surface/90 p-2 shadow-card">
      <span className="mx-auto mb-2 h-1 w-6 rounded-full bg-line-strong" />
      <div className="rounded-md bg-accent-soft p-1.5">
        <span className={`block h-1.5 w-2/3 ${accentBar}`} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-6 rounded-md ${i === 1 ? 'bg-accent/40' : 'bg-surface-2'} border border-line`} />
        ))}
      </div>
      <span className={`mt-2 block h-1 w-full ${bar}`} />
      <span className={`mt-1 block h-1 w-3/4 ${bar}`} />
    </div>
  )
}
