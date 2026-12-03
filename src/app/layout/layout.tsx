import { useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'

interface InviteLayoutProps {
  children: ReactNode
}

const navLinks = [
  { href: '#couple', label: 'Couple' },
  { href: '#blessings', label: 'Blessings' },
  { href: '#events', label: 'Events' },
  { href: '#venue', label: 'Venue' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#rsvp', label: 'RSVP' },
]

export function InviteLayout({ children }: InviteLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-parchment/90 backdrop-blur-md border-b border-gold/35 transition-colors"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl text-emerald hover:text-gold-dim transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                stroke="#C6A15B"
                strokeWidth="1.4"
                fill="#C6A15B"
                fillOpacity="0.2"
              />
            </svg>
            <span>{weddingConfig.couple.displayNames}</span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-ui text-ink/80">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-emerald font-medium transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-emerald hover:bg-cream transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-gold/25 bg-parchment/95 px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-ink/85 hover:text-emerald transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main id="top" className="pt-16">
        {children}
      </main>
    </>
  )
}
