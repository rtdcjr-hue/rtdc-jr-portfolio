import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './BrandIcons'

/** Contact channels, shared by the hero, contact section and footer. */
export const channels = [
  { label: 'Email', copyText: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: 'LinkedIn', copyText: profile.socials.linkedin, href: profile.socials.linkedin, icon: LinkedInIcon, external: true },
  { label: 'Facebook', copyText: profile.socials.facebook, href: profile.socials.facebook, icon: FacebookIcon, external: true },
  { label: 'Instagram', copyText: profile.socials.instagram, href: profile.socials.instagram, icon: InstagramIcon, external: true },
]

export function SocialButtons({ size = 16 }: { size?: number }) {
  return channels.map(({ label, href, icon: Icon, external }) => (
    <a
      key={label}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="icon-btn"
      aria-label={label}
    >
      <Icon size={size} aria-hidden="true" />
    </a>
  ))
}
