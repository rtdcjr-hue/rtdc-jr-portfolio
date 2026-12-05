import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { useMediaQuery } from '../useMediaQuery'

interface ScrollTiltProps {
  children: ReactNode
  className?: string
  /** Starting tilt in degrees; the element flattens as it scrolls into place. */
  tilt?: number
}

/**
 * 3D scroll effect: the element starts tipped back in perspective and
 * rises/flattens as it scrolls into view. Disabled for reduced motion.
 */
export function ScrollTilt({ children, className = '', tilt = 16 }: ScrollTiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const phone = useMediaQuery('(max-width: 767px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', phone ? 'start 0.85' : 'start 0.6'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [phone ? 0 : tilt, 0])
  const y = useTransform(scrollYProgress, [0, 1], [phone ? 24 : 70, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [phone ? 1 : 0.92, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [phone ? 0.6 : 0, phone ? 1 : 0.85, 1])

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <m.div
        className="h-full"
        style={reduce ? undefined : { rotateX, y, scale, opacity, transformOrigin: '50% 100%' }}
      >
        {children}
      </m.div>
    </div>
  )
}
