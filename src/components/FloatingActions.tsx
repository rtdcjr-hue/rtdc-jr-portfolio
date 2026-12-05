import { AnimatePresence, m } from 'framer-motion'
import { Download, Share2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { asset, profile } from '../data/profile'
import { channels } from './SocialLinks'

const button =
  'flex h-12 w-12 items-center justify-center rounded-full shadow-[0_10px_24px_-8px_rgba(15,35,70,0.45)] transition-colors'

/** Phone-only floating buttons: social media (expands upward) and resume download. */
export function FloatingActions() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on Escape or a tap anywhere else.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const ToggleIcon = open ? X : Share2

  return (
    <div
      ref={ref}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-center gap-3 md:hidden"
    >
      <AnimatePresence>
        {open && (
          <m.ul
            id="floating-socials"
            aria-label="Social media"
            className="flex flex-col gap-3"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: { transition: { staggerChildren: 0.04 } },
              show: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
            }}
          >
            {channels.map(({ label, href, icon: Icon, external }) => (
              <m.li
                key={label}
                variants={{ hidden: { opacity: 0, y: 24, scale: 0.4 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() => setOpen(false)}
                  className={`${button} border border-line-strong bg-surface text-accent`}
                  aria-label={label}
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              </m.li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`${button} cursor-pointer bg-accent text-white`}
        aria-expanded={open}
        aria-controls="floating-socials"
        aria-label={open ? 'Close social media links' : 'Show social media links'}
      >
        <m.span key={String(open)} initial={{ rotate: -90, scale: 0.6 }} animate={{ rotate: 0, scale: 1 }}>
          <ToggleIcon size={20} aria-hidden="true" />
        </m.span>
      </button>

      <a href={asset(profile.cvFile)} download className={`${button} bg-fg text-bg`} aria-label="Download resume">
        <Download size={20} aria-hidden="true" />
      </a>
    </div>
  )
}
