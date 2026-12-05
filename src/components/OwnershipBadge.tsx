import { Building2, Lock, Tag } from 'lucide-react'
import type { ProjectOwnership } from '../data/types'

export const ownershipLabel: Record<ProjectOwnership, string> = {
  philrice: 'Owned by PhilRice',
  'for-sale': 'For Sale',
}

export function OwnershipBadge({ ownership, className = '' }: { ownership: ProjectOwnership; className?: string }) {
  const forSale = ownership === 'for-sale'
  const Icon = forSale ? Tag : Building2
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-card backdrop-blur ${
        forSale
          ? 'border-emerald-500/30 bg-emerald-50/95 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
          : 'border-line-strong bg-surface/95 text-fg'
      } ${className}`}
    >
      <Icon size={12} aria-hidden="true" />
      {ownershipLabel[ownership]}
    </span>
  )
}

export function ConfidentialBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-50/95 px-2.5 py-1 text-[11px] font-semibold text-amber-800 shadow-card backdrop-blur dark:bg-amber-950/80 dark:text-amber-300 ${className}`}
    >
      <Lock size={12} aria-hidden="true" />
      Confidential
    </span>
  )
}
