import { m } from 'framer-motion'
import type { CSSProperties } from 'react'
import type { SimpleIcon } from 'simple-icons'

/** Row of brand icons with a staggered entrance and a lift on hover. */
export function StackIcons({ icons, delay = 0.6 }: { icons: SimpleIcon[]; delay?: number }) {
  return (
    <div className="card mt-4 px-4 py-3">
      <p className="mb-2.5 font-mono text-[10px] font-medium tracking-widest text-subtle uppercase">Tech stack</p>
      <m.ul
        className="grid grid-cols-5 gap-1.5 sm:grid-cols-[repeat(var(--count),minmax(0,1fr))]"
        style={{ '--count': icons.length } as CSSProperties}
        aria-label="Core technologies"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
      >
        {icons.map((icon) => (
          <m.li
            key={icon.slug}
            variants={{ hidden: { opacity: 0, y: 10, scale: 0.8 }, show: { opacity: 1, y: 0, scale: 1 } }}
            className="group relative"
          >
            <span
              title={icon.title}
              className="flex h-10 w-full sm:aspect-square sm:h-auto items-center justify-center rounded-lg border border-line bg-surface-2 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-line-strong group-hover:shadow-card dark:bg-white/90"
            >
              <svg role="img" viewBox="0 0 24 24" width={16} height={16} fill={`#${icon.hex}`} aria-label={icon.title}>
                <path d={icon.path} />
              </svg>
            </span>
            {/* tooltip */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 rounded-md bg-fg px-2 py-1 text-[10px] font-medium whitespace-nowrap text-bg opacity-0 transition-opacity group-hover:opacity-100"
            >
              {icon.title}
            </span>
          </m.li>
        ))}
      </m.ul>
    </div>
  )
}
