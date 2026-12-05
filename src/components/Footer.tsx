import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { SocialButtons } from './SocialLinks'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line py-10 max-md:pb-36">
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <img
            src={profile.avatar}
            alt=""
            width={32}
            height={32}
            loading="lazy"
            className="h-8 w-8 rounded-full object-cover ring-1 ring-line-strong"
          />
          <p className="text-sm text-subtle">
            © {year} {profile.name}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <SocialButtons />
          <a href="#home" className="btn-secondary ml-2 px-3 py-2">
            <ArrowUp size={15} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
