import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import { OrnamentalDivider } from '@/app/components/IslamicOrnaments'
import { LoveSceneryBg } from '@/app/components/LoveSceneryBg'

export function CoupleSection() {
  const { heading, subheading, bride, groom } = weddingConfig.coupleProfiles

  return (
    <section
      id="couple"
      className="relative py-20 sm:py-28 px-3 sm:px-6 lg:px-8 bg-parchment overflow-hidden"
      aria-labelledby="couple-heading"
    >
      <LoveSceneryBg opacity={0.22} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-crimson mb-2">
            <Heart className="w-3.5 h-3.5 fill-crimson" aria-hidden="true" />
            <span className="font-display italic text-base sm:text-lg">
              Two Souls, One Heart
            </span>
            <Heart className="w-3.5 h-3.5 fill-crimson" aria-hidden="true" />
          </div>
          <h2 id="couple-heading" className="font-display text-3xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-sm sm:text-lg">{subheading}</p>
        </div>

        {/* 2-Column Grid on Mobile so guests see both Bride & Groom in one view */}
        <div className="relative grid grid-cols-2 md:grid-cols-11 gap-3 sm:gap-6 items-start md:items-center">
          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 flex flex-col items-center text-center"
          >
            <div className="relative mb-4 sm:mb-7 p-1.5 sm:p-2.5 mughal-arch border border-gold/65 bg-cream/75 shadow-lg shadow-crimson/10">
              <div className="w-36 h-48 sm:w-56 sm:h-72 md:w-64 md:h-80 overflow-hidden mughal-arch border border-crimson/25">
                <img
                  src={bride.image}
                  alt={bride.fullName}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-crimson mb-1">
              {bride.role}
            </span>
            <h3 className="font-display text-xl sm:text-3xl text-ink mb-1 sm:mb-2">
              {bride.fullName}
            </h3>
            <p className="text-[11px] sm:text-sm text-gold-dim font-medium mb-2 leading-snug">
              {bride.parentsLine}
            </p>
            <p className="hidden sm:block text-sm text-muted leading-relaxed max-w-xs">
              {bride.bio}
            </p>
          </motion.div>

          {/* Center Heart / Monogram Medallion */}
          <div className="hidden md:flex md:col-span-1 flex-col items-center justify-center py-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-crimson/35 bg-cream text-crimson shadow-md shadow-crimson/10">
              <Heart className="w-6 h-6 fill-crimson/85" aria-hidden="true" />
            </div>
          </div>

          {/* Mobile Center Floating Heart */}
          <div
            className="md:hidden pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 bg-parchment text-crimson shadow-md"
            aria-hidden="true"
          >
            <Heart className="w-4 h-4 fill-crimson" />
          </div>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="md:col-span-5 flex flex-col items-center text-center"
          >
            <div className="relative mb-4 sm:mb-7 p-1.5 sm:p-2.5 mughal-arch border border-gold/65 bg-cream/75 shadow-lg shadow-emerald/10">
              <div className="w-36 h-48 sm:w-56 sm:h-72 md:w-64 md:h-80 overflow-hidden mughal-arch border border-emerald/25">
                <img
                  src={groom.image}
                  alt={groom.fullName}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <span className="text-xs sm:text-sm font-medium text-emerald-royal mb-1">
              {groom.role}
            </span>
            <h3 className="font-display text-xl sm:text-3xl text-ink mb-1 sm:mb-2">
              {groom.fullName}
            </h3>
            <p className="text-[11px] sm:text-sm text-gold-dim font-medium mb-2 leading-snug">
              {groom.parentsLine}
            </p>
            <p className="hidden sm:block text-sm text-muted leading-relaxed max-w-xs">
              {groom.bio}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
