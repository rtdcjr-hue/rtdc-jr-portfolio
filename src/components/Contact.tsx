import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { channels } from './SocialLinks'

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      setTimeout(() => setCopied((c) => (c === label ? null : c)), 2000)
    } catch {
      // Clipboard blocked or unavailable: show the text so it can be copied by hand.
      window.prompt(`Copy ${label}:`, text)
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk about your next system."
      description="Open to software development roles, remote work, freelance and capstone projects, and government software engagements."
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="card mb-3 flex items-center gap-4 p-4">
            <img
              src={profile.avatar}
              alt={`Photo of ${profile.name}`}
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-line-strong"
            />
            <div className="min-w-0">
              <p className="font-semibold text-fg">{profile.name}</p>
              <p className="text-sm text-muted">
                {profile.position} · {profile.organizationShort}
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {channels.map((c) => {
              const Icon = c.icon
              const done = copied === c.label
              return (
                <li key={c.label} className="card flex flex-col items-center gap-3 p-4">
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    aria-label={c.label}
                    title={c.label}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(c.label, c.copyText)}
                    className="btn-secondary px-3 py-1.5 text-xs pointer-coarse:px-4"
                    aria-label={`Copy ${c.label}`}
                  >
                    {done ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    <span aria-live="polite">{done ? 'Copied' : 'Copy'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
