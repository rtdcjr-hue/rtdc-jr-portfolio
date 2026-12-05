import { AnimatePresence, m } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/navigation'
import { profile } from '../data/profile'
import { CvButton } from './CvButton'
import { useActiveSection } from './useActiveSection'
import { useTheme } from './useTheme'

const sectionIds = navLinks.map((l) => l.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? `border-b border-line backdrop-blur-md ${open ? 'bg-bg/95' : 'bg-bg/80'}` : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4">
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-2.5" aria-label={`${profile.name}, back to top`}>
          <img
            src={profile.avatar}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-line-strong transition-shadow group-hover:ring-2 group-hover:ring-accent"
          />
          <span className="text-[13px] leading-tight font-semibold tracking-tight text-fg min-[360px]:text-sm sm:whitespace-nowrap">{profile.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`rounded-md px-2 py-2 text-sm transition-colors xl:px-3 ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="icon-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <ThemeIcon size={16} aria-hidden="true" />
          </button>
          <div className="hidden sm:block">
            <CvButton compact />
          </div>
          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            // No height animation: measuring it resets the scroll position and cancels the jump to the tapped section.
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-card lg:hidden"
          >
            <ul className="container-page flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain py-3 sm:grid sm:grid-cols-2 sm:gap-x-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-2 py-3 text-base ${
                      active === link.id ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 pb-1 sm:hidden">
                <CvButton variant="primary" />
              </li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
