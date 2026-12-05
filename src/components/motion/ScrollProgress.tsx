import { m, useScroll, useSpring } from 'framer-motion'

/** Thin reading-progress bar along the top edge of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-accent to-sky-400"
      style={{ scaleX }}
    />
  )
}
