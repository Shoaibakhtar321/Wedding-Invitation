import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ArrowDown, Heart } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import {
  CornerFiligree,
  JaaliPatternBg,
  OrnamentalDivider,
} from '@/app/components/IslamicOrnaments'
import { LoveSceneryBg } from '@/app/components/LoveSceneryBg'

gsap.registerPlugin(ScrollTrigger, SplitText)

export interface HeroSectionProps {
  coupleNames?: string
  weddingDate?: string
  venue?: string
  welcomeNote?: string
  tagline?: string
  backgroundImage?: string
}

export const HeroSection = ({
  coupleNames = weddingConfig.couple.displayNames,
  weddingDate = weddingConfig.event.dateDisplay,
  venue = weddingConfig.event.venueShort,
  tagline = weddingConfig.couple.tagline,
  backgroundImage = weddingConfig.hero.backgroundImage,
}: HeroSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const hero = containerRef.current
      const bismillah = hero.querySelector('.hero-bismillah')
      const urdu = hero.querySelector('.hero-urdu')
      const names = hero.querySelector('.hero-names')
      const divider = hero.querySelector('.hero-divider')
      const details = hero.querySelectorAll('.hero-detail')
      const scrollIndicator = hero.querySelector('.hero-scroll')
      const background = hero.querySelector('.hero-bg')

      if (reducedMotion) {
        gsap.set([bismillah, urdu, names, divider, details, scrollIndicator], { opacity: 1 })
        return
      }

      const splitNames = new SplitText(names, { type: 'words' })
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (backgroundImage && background) {
        tl.from(background, { opacity: 0, scale: 1.05, duration: 1.6 }, 0)
      }

      if (bismillah) {
        tl.from(bismillah, { opacity: 0, y: 14, duration: 0.8 }, 0.15)
      }

      if (urdu) {
        tl.from(urdu, { opacity: 0, y: 14, duration: 0.8 }, 0.3)
      }

      tl.from(
        splitNames.words,
        {
          opacity: 0,
          y: 22,
          stagger: 0.08,
          duration: 1,
        },
        '-=0.4'
      )

      if (divider) {
        tl.from(divider, { opacity: 0, scaleX: 0.6, duration: 0.8 }, '-=0.5')
      }

      if (details.length) {
        tl.from(
          details,
          {
            opacity: 0,
            y: 18,
            stagger: 0.1,
            duration: 0.75,
          },
          '-=0.4'
        )
      }

      if (scrollIndicator) {
        tl.fromTo(
          scrollIndicator,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.2'
        )
      }

      if (backgroundImage && background) {
        gsap.to(background, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [coupleNames, weddingDate, venue, backgroundImage])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-emerald py-14 sm:py-20 px-4 sm:px-6"
      aria-labelledby="hero-heading"
    >
      {backgroundImage && (
        <div
          className="hero-bg absolute inset-0 bg-cover bg-center z-0 opacity-35"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Deep Emerald & Antique Gold Royal Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(23, 76, 59, 0.72) 0%, rgba(18, 61, 50, 0.94) 75%)',
        }}
      />
      <JaaliPatternBg color="#E5D3A3" opacity={0.07} className="z-10" />
      <LoveSceneryBg opacity={0.28} className="z-10" />

      {/* Mughal Arch Invitation Frame */}
      <div className="relative z-20 w-full max-w-3xl mx-auto">
        <div className="relative mughal-arch border border-gold/55 bg-parchment/95 px-6 pt-16 pb-12 sm:px-14 sm:pt-20 sm:pb-14 text-center shadow-2xl shadow-black/35">
          {/* Inner delicate gold arch border */}
          <div
            className="pointer-events-none absolute inset-3 mughal-arch border border-gold/30"
            aria-hidden="true"
          />

          <CornerFiligree position="bottom-left" />
          <CornerFiligree position="bottom-right" />

          {/* Bismillah Heading */}
          <p
            className="hero-bismillah arabic-text text-xl sm:text-2xl text-emerald mb-2"
            lang="ar"
            dir="rtl"
          >
            {weddingConfig.islamic.bismillahArabic}
          </p>

          {/* Urdu Wedding Greeting */}
          <p
            className="hero-urdu urdu-text text-base sm:text-lg text-gold-dim mb-6"
            lang="ur"
            dir="rtl"
          >
            {weddingConfig.islamic.urduGreeting}
          </p>

          {/* Couple Names */}
          <h1
            id="hero-heading"
            className="hero-names font-display font-normal tracking-tight leading-[1.08] text-emerald text-4xl sm:text-6xl md:text-7xl mb-5"
          >
            {coupleNames}
          </h1>

          <div className="hero-divider mb-6">
            <OrnamentalDivider />
          </div>

          <p className="hero-detail text-base sm:text-lg text-muted max-w-xl mx-auto leading-relaxed mb-7">
            {tagline}
          </p>

          {/* Date & Venue */}
          <div className="hero-detail inline-flex flex-col items-center gap-1 rounded-2xl bg-cream/85 border border-gold/45 px-7 py-4 mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson">
              <Heart className="w-3 h-3 fill-crimson" aria-hidden="true" />
              <span>Save the Date</span>
              <Heart className="w-3 h-3 fill-crimson" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl sm:text-3xl text-ink">{weddingDate}</span>
            <span className="text-sm text-emerald-royal font-medium">{venue}</span>
          </div>

          {/* Actions */}
          <div className="hero-detail flex flex-wrap items-center justify-center gap-4">
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-3.5 text-sm font-medium text-parchment border border-gold/60 shadow-md shadow-crimson/25 transition-colors hover:bg-crimson-soft"
            >
              <Heart className="w-4 h-4 fill-champagne text-champagne" aria-hidden="true" />
              <span>Confirm Attendance</span>
            </a>
            <a
              href="#events"
              className="inline-flex items-center justify-center rounded-full border border-gold bg-parchment px-8 py-3.5 text-sm font-medium text-emerald transition-colors hover:bg-cream"
            >
              View Festivities
            </a>
          </div>
        </div>

        {/* Refined Scroll Indicator */}
        <div className="mt-6 flex justify-center">
          <a
            href="#countdown"
            className="hero-scroll inline-flex items-center gap-2 text-xs sm:text-sm text-champagne/90 hover:text-gold transition-colors opacity-0"
            aria-label="Scroll to wedding countdown"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-4 h-4 text-gold" />
          </a>
        </div>
      </div>
    </section>
  )
}
