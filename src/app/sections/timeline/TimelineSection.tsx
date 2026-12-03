import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Clock, MapPin } from 'lucide-react'
import {
  weddingConfig,
  type TimelineEvent,
  type WeddingEventVariant,
} from '@/config/wedding.config'
import {
  CornerFiligree,
  JaaliPatternBg,
  OrnamentalDivider,
} from '@/app/components/IslamicOrnaments'

gsap.registerPlugin(ScrollTrigger)

interface TimelineSectionProps {
  heading?: string
  subheading?: string
  events?: TimelineEvent[]
}

const variantStyles: Record<
  WeddingEventVariant,
  {
    card: string
    badge: string
    accentText: string
    filigreeColor: string
    subtitle: string
  }
> = {
  mehndi: {
    card: 'bg-parchment border-[#D49B2A]/60 shadow-md shadow-[#D49B2A]/10',
    badge: 'bg-[#D49B2A]/15 text-[#9A6D12] border border-[#D49B2A]/40',
    accentText: 'text-[#174C3B]',
    filigreeColor: '#D49B2A',
    subtitle: 'Marigold & Henna Festivity',
  },
  nikah: {
    card: 'bg-parchment border-emerald/45 shadow-md shadow-emerald/10',
    badge: 'bg-emerald text-parchment border border-gold/50',
    accentText: 'text-emerald',
    filigreeColor: '#C6A15B',
    subtitle: 'Sacred Union & Prayers',
  },
  baraat: {
    card: 'bg-parchment border-burgundy/50 shadow-md shadow-burgundy/10',
    badge: 'bg-burgundy text-parchment border border-gold/40',
    accentText: 'text-burgundy',
    filigreeColor: '#702D3A',
    subtitle: 'Royal Procession & Rukhsati',
  },
  walima: {
    card: 'bg-parchment border-gold/60 shadow-md shadow-gold/10',
    badge: 'bg-champagne/45 text-emerald border border-gold/50',
    accentText: 'text-emerald-royal',
    filigreeColor: '#C6A15B',
    subtitle: 'Grand Reception Feast',
  },
}

function inferVariant(event: TimelineEvent): WeddingEventVariant {
  if (event.variant) return event.variant
  const lower = event.title.toLowerCase()
  if (lower.includes('mehndi')) return 'mehndi'
  if (lower.includes('nikah')) return 'nikah'
  if (lower.includes('baraat')) return 'baraat'
  return 'walima'
}

export const TimelineSection = ({
  heading = weddingConfig.timeline.heading,
  subheading = weddingConfig.timeline.subheading,
  events = weddingConfig.timeline.events,
}: TimelineSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const items = Array.from(sectionRef.current?.querySelectorAll('.event-card') || [])

      if (!reducedMotion && items.length) {
        gsap.from(items, {
          opacity: 0,
          y: 26,
          stagger: 0.12,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [events])

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-cream/75 border-y border-gold/25 overflow-hidden"
      aria-labelledby="events-heading"
    >
      <JaaliPatternBg color="#123D32" opacity={0.04} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display italic text-lg text-gold-dim mb-2">
            Shadi Celebrations
          </p>
          <h2 id="events-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event) => {
            const variant = inferVariant(event)
            const style = variantStyles[variant]

            return (
              <article
                key={`${event.title}-${event.time}`}
                className={`event-card relative rounded-3xl border p-8 sm:p-9 transition-transform duration-300 hover:-translate-y-1 ${style.card}`}
              >
                <CornerFiligree position="top-left" color={style.filigreeColor} />
                <CornerFiligree position="top-right" color={style.filigreeColor} />

                <div className="flex items-start justify-between gap-4 mb-4 pt-2">
                  <div>
                    <p className={`text-xs font-semibold mb-1 ${style.accentText}`}>
                      {style.subtitle}
                    </p>
                    <h3 className="font-display text-3xl text-ink">{event.title}</h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium shrink-0 ${style.badge}`}
                  >
                    <span aria-hidden="true">{event.icon}</span>
                    <span>{event.time}</span>
                  </span>
                </div>

                {event.date && (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-gold-dim mb-3">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>{event.date}</span>
                  </div>
                )}

                <p className="text-muted leading-relaxed mb-5">{event.description}</p>

                <div className="pt-4 border-t border-gold/20 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div className={`inline-flex items-center gap-1.5 font-medium ${style.accentText}`}>
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{event.location}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-muted">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
