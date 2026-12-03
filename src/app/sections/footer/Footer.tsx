import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, Heart } from 'lucide-react'
import { weddingConfig } from '@/config/wedding.config'
import {
  CrescentMotif,
  JaaliPatternBg,
  OrnamentalDivider,
} from '@/app/components/IslamicOrnaments'
import { LoveSceneryBg } from '@/app/components/LoveSceneryBg'

export const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-emerald text-parchment border-t border-gold/40 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <JaaliPatternBg color="#E5D3A3" opacity={0.07} />
      <LoveSceneryBg opacity={0.18} />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        <div className="flex justify-center items-center gap-3">
          <CrescentMotif color="#E5D3A3" />
        </div>

        <h2 className="inline-flex items-center justify-center gap-2.5 font-display text-3xl sm:text-4xl text-parchment">
          <span>{weddingConfig.couple.displayNames}</span>
          <Heart className="w-5 h-5 fill-crimson-soft text-crimson-soft" aria-hidden="true" />
        </h2>

        <p className="urdu-text text-xl text-champagne" lang="ur" dir="rtl">
          {weddingConfig.footer.urduFarewell}
        </p>

        <OrnamentalDivider light />

        {/* Closing Dua */}
        <div className="max-w-2xl mx-auto space-y-2 pt-2">
          <p className="arabic-text text-xl sm:text-2xl text-gold" lang="ar" dir="rtl">
            {weddingConfig.islamic.closingDuaArabic}
          </p>
          <p className="text-sm italic text-champagne/85">
            {weddingConfig.islamic.closingDuaTranslation}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-champagne/90 pt-4">
          <span>{weddingConfig.event.dateDisplay}</span>
          <span className="text-gold">{weddingConfig.couple.hashtag}</span>
          <a
            href={`mailto:${weddingConfig.footer.email}`}
            className="hover:text-gold transition-colors"
          >
            {weddingConfig.footer.email}
          </a>
          <span>{weddingConfig.footer.instagram}</span>
        </div>

        <p className="text-xs text-champagne/70 pt-2">
          {weddingConfig.footer.loveNote}
        </p>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-emerald/95 text-gold shadow-lg backdrop-blur-md transition-colors hover:bg-emerald-royal"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
