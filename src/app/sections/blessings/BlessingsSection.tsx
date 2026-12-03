import { motion } from 'framer-motion'
import { weddingConfig } from '@/config/wedding.config'
import {
  CornerFiligree,
  JaaliPatternBg,
  OrnamentalDivider,
} from '@/app/components/IslamicOrnaments'

export function BlessingsSection() {
  const {
    bismillahArabic,
    urduInvitationLine,
    quranVerseArabic,
    quranVerseTranslation,
    quranVerseReference,
  } = weddingConfig.islamic

  return (
    <section
      id="blessings"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream/75 border-y border-gold/25 overflow-hidden"
      aria-label="Islamic wedding blessings"
    >
      <JaaliPatternBg color="#C6A15B" opacity={0.07} />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl bg-parchment/95 border border-gold/45 px-6 py-12 sm:px-14 sm:py-16 text-center shadow-xl shadow-emerald/5"
        >
          <CornerFiligree position="top-left" />
          <CornerFiligree position="top-right" />
          <CornerFiligree position="bottom-left" />
          <CornerFiligree position="bottom-right" />

          {/* Bismillah */}
          <p
            className="arabic-text text-2xl sm:text-3xl text-emerald mb-6"
            lang="ar"
            dir="rtl"
          >
            {bismillahArabic}
          </p>

          <OrnamentalDivider className="mb-8" />

          {/* Quranic Verse (Surah Ar-Rum 30:21) */}
          <blockquote className="space-y-4 mb-8">
            <p
              className="arabic-text text-xl sm:text-2xl md:text-3xl text-ink leading-loose"
              lang="ar"
              dir="rtl"
            >
              {quranVerseArabic}
            </p>
            <p className="font-display italic text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
              “{quranVerseTranslation}”
            </p>
            <footer className="text-sm font-medium text-gold-dim">
              — {quranVerseReference}
            </footer>
          </blockquote>

          {/* Urdu Invitation Line */}
          <div className="pt-4 border-t border-gold/20 max-w-xl mx-auto">
            <p
              className="urdu-text text-lg sm:text-xl text-emerald-royal"
              lang="ur"
              dir="rtl"
            >
              {urduInvitationLine}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
