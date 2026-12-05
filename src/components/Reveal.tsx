import { m } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  /** Element to render; use "li" inside lists to keep valid markup. */
  as?: 'div' | 'li'
}

/** Fades content up once when it scrolls into view. Honors reduced-motion via MotionConfig. */
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const Comp = as === 'li' ? m.li : m.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}
