import { Check, Copy, ExternalLink, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/profile'
import { channels } from './SocialLinks'

const template = (topic: string) => `Hi ${profile.shortName},

I would like to inquire about: ${topic}

Name:
Organization / School:
Details:
Target timeline:

Thank you!`

interface InquireButtonProps {
  /** Service or system name placed in the ready-made message. */
  topic: string
  className: string
  children: ReactNode
}

/** Button that opens a modal with a ready-to-copy inquiry message and the contact channels. */
export function InquireButton({ topic, className, children }: InquireButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`cursor-pointer ${className}`} aria-haspopup="dialog">
        {children}
      </button>
      {open && <InquireDialog topic={topic} onClose={() => setOpen(false)} />}
    </>
  )
}

/** Native <dialog>: it stacks above other modals and traps focus on its own. */
function InquireDialog({ topic, onClose }: { topic: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const [message, setMessage] = useState(() => template(topic))
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previouslyFocused = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog?.showModal()
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      previouslyFocused?.focus()
    }
  }, [])

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000)
    } catch {
      // Clipboard blocked or unavailable: let the visitor copy by hand.
      if (key === 'message') messageRef.current?.select()
      else window.prompt(`Copy ${key}:`, text)
    }
  }

  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(`Inquiry: ${topic}`)}&body=${encodeURIComponent(message)}`

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="inquire-dialog-title"
      aria-describedby="inquire-dialog-help"
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-0 text-left text-fg shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // Keeps Escape and Tab from also reaching the project details modal underneath.
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="inquire-dialog-title" className="text-lg font-semibold tracking-tight text-fg">
              Send an inquiry
            </h2>
            <p className="mt-0.5 text-sm text-subtle">{topic}</p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0 cursor-pointer" aria-label="Close inquiry">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p id="inquire-dialog-help" className="mt-4 text-sm leading-relaxed text-muted">
          Fill in your details, copy the message, then paste and send it to any of the accounts below.
        </p>

        <label htmlFor="inquire-message" className="mt-4 block text-xs tracking-wide text-subtle uppercase">
          Your message
        </label>
        <textarea
          id="inquire-message"
          ref={messageRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={10}
          className="mt-1.5 w-full resize-y rounded-xl border border-line bg-bg-elevated p-3 text-base leading-relaxed text-fg sm:text-sm"
        />
        <button type="button" onClick={() => copy('message', message)} className="btn-primary mt-2 w-full cursor-pointer justify-center">
          {copied === 'message' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span aria-live="polite">{copied === 'message' ? 'Message copied' : 'Copy message'}</span>
        </button>

        <h3 className="mt-6 text-xs tracking-wide text-subtle uppercase">Send it to</h3>
        <ul className="mt-2 space-y-2">
          {channels.map(({ label, copyText, href, icon: Icon, external }) => (
            <li key={label} className="flex items-center gap-3 rounded-xl border border-line bg-bg-elevated p-3">
              <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-fg">{label}</p>
                <p className="truncate text-xs text-subtle">{copyText.replace(/^https:\/\/(www\.)?/, '')}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(label, copyText)}
                className="icon-btn shrink-0 cursor-pointer"
                aria-label={`Copy ${label} address`}
                title={`Copy ${label} address`}
              >
                {copied === label ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              </button>
              <a
                href={external ? href : emailHref}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="icon-btn shrink-0"
                aria-label={`Open ${label}`}
                title={`Open ${label}`}
              >
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>,
    document.body,
  )
}
