import { Download } from 'lucide-react'
import { asset, profile } from '../data/profile'

interface CvButtonProps {
  variant?: 'primary' | 'secondary'
  compact?: boolean
}

/** Downloads the resume set in profile.cvFile. */
export function CvButton({ variant = 'secondary', compact = false }: CvButtonProps) {
  const cls = `${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${compact ? 'px-3 py-2' : ''}`

  return (
    <a href={asset(profile.cvFile)} download className={cls}>
      <Download size={16} aria-hidden="true" />
      Download Resume
    </a>
  )
}
