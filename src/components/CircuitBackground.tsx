/**
 * Page background styled as the wiring around an AI chip: a faint repeating
 * circuit board, a central chip with traces fanning out from its pins, and
 * light pulses travelling along them. Decorative only; pulses stop for reduced motion.
 */
export function CircuitBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-accent">
      {/* repeating board traces */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.065] dark:opacity-[0.09]">
        <defs>
          <pattern id="board" width="240" height="240" patternUnits="userSpaceOnUse">
            <path
              d="M0 40H60L90 70H150M150 70V130L180 160H240M40 240V190L70 160H110M200 0V24L176 48M0 160H20L40 140V100M120 240V210L140 190H200M90 0V20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <g fill="currentColor">
              {[[150, 130], [110, 160], [176, 48], [40, 100], [200, 190], [90, 20]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
              ))}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#board)" />
      </svg>

      {/* chip and the wires leaving its four sides */}
      <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="currentColor" className="opacity-[0.09] md:opacity-[0.14] dark:opacity-[0.16] md:dark:opacity-30">
          {SIDES.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              {WIRES.map((w) => (
                <g key={w.d}>
                  <path d={w.d} strokeWidth="1.5" />
                  <circle cx={w.endX} cy={w.endY} r="4" strokeWidth="1.5" />
                </g>
              ))}
            </g>
          ))}
          <rect x="-90" y="-90" width="180" height="180" rx="18" strokeWidth="2.5" />
          <rect x="-66" y="-66" width="132" height="132" rx="10" strokeWidth="1" />
          <text y="13" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono text-[38px] font-medium">
            RTDC
          </text>
        </g>

        <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="opacity-25 motion-reduce:hidden md:opacity-45 dark:opacity-45 md:dark:opacity-70">
          {SIDES.map((angle, s) => (
            <g key={angle} transform={`rotate(${angle})`}>
              {[WIRES[(s * 2) % 7], WIRES[(s * 2 + 3) % 7]].map((w, i) => (
                <path
                  key={w.d}
                  d={w.d}
                  pathLength={1000}
                  strokeDasharray="45 1100"
                  className="animate-[pulse-wire_6s_linear_infinite]"
                  style={{ animationDelay: `${-(s * 1.3 + i * 2.9)}s` }}
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

const SIDES = [0, 90, 180, 270]

/** Seven wires for the right-hand side of the chip; the other sides are rotations of these. */
const WIRES = [-3, -2, -1, 0, 1, 2, 3].map((k) => {
  const y = k * 20
  const bend = 130 + (3 - Math.abs(k)) * 30 // outer pins turn first so wires never cross
  const spread = Math.abs(k) * 40
  const endX = 470 - ((k + 3) % 3) * 70
  const endY = y + Math.sign(k) * spread
  return { d: `M90 ${y}H${bend}L${bend + spread} ${endY}H${endX - 4}`, endX, endY }
})
