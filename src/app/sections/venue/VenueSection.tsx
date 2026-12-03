import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Car, Compass, ExternalLink, MapPin, Sparkles } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import { CornerFiligree, OrnamentalDivider } from '@/app/components/IslamicOrnaments'

gsap.registerPlugin(ScrollTrigger)

interface VenueSectionProps {
  heading?: string
  subheading?: string
  name?: string
  address?: string
  mapUrl?: string
  parking?: string
  transport?: string
  dressCode?: string
}

export const VenueSection = ({
  heading = weddingConfig.venue.heading,
  subheading = weddingConfig.venue.subheading,
  name = weddingConfig.venue.name,
  address = weddingConfig.venue.address,
  mapUrl = weddingConfig.venue.mapUrl,
  parking = weddingConfig.venue.parking,
  transport = weddingConfig.venue.transport,
  dressCode = weddingConfig.venue.dressCode,
}: VenueSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const cards = Array.from(sectionRef.current?.querySelectorAll('.venue-card') || [])

      if (!reducedMotion && cards.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 22,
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
  }, [])

  return (
    <section
      id="venue"
      ref={sectionRef}
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-parchment"
      aria-labelledby="venue-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display italic text-lg text-gold-dim mb-2">Where we gather</p>
          <h2 id="venue-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Mughal Arch Inspired Venue Card */}
          <div className="venue-card relative lg:col-span-5 mughal-arch bg-emerald text-parchment border border-gold/60 p-8 pt-14 flex flex-col justify-between shadow-xl shadow-emerald/15">
            <CornerFiligree position="bottom-left" color="#E5D3A3" />
            <CornerFiligree position="bottom-right" color="#E5D3A3" />

            <div className="text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-royal border border-gold/50 text-gold mb-6">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-display text-3xl text-parchment mb-3">{name}</h3>
              <p className="text-champagne/90 text-base leading-relaxed mb-8">{address}</p>
            </div>

            <div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-emerald shadow-md transition-colors hover:bg-champagne"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Hospitality & Attire Details */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="venue-card rounded-3xl bg-cream/60 border border-gold/35 p-7 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald/10 text-gold-dim mb-4">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl text-ink mb-2">Valet &amp; Arrival</h3>
              <p className="text-muted text-sm leading-relaxed">{parking}</p>
            </div>

            <div className="venue-card rounded-3xl bg-cream/60 border border-gold/35 p-7 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald/10 text-gold-dim mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl text-ink mb-2">Directions &amp; Access</h3>
              <p className="text-muted text-sm leading-relaxed">{transport}</p>
            </div>

            <div className="venue-card sm:col-span-2 rounded-3xl bg-cream/60 border border-gold/35 p-7 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-burgundy/10 text-burgundy mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl text-ink mb-2">Traditional Attire</h3>
              <p className="text-muted text-sm leading-relaxed">{dressCode}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
