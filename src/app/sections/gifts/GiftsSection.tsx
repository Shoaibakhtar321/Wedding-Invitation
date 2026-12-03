import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { weddingConfig, type GiftItem } from '@/config/wedding.config'
import { OrnamentalDivider } from '@/app/components/IslamicOrnaments'

interface GiftsSectionProps {
  heading?: string
  subheading?: string
  note?: string
  gifts?: GiftItem[]
}

export const GiftsSection = ({
  heading = weddingConfig.gifts.heading,
  subheading = weddingConfig.gifts.subheading,
  note = weddingConfig.gifts.note,
  gifts = weddingConfig.gifts.items,
}: GiftsSectionProps) => {
  return (
    <section
      id="gifts"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-cream/75 border-t border-gold/25"
      aria-labelledby="gifts-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-display italic text-lg text-gold-dim mb-2">With gratitude</p>
          <h2 id="gifts-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {gifts.map((gift) => (
            <motion.a
              key={gift.name}
              href={gift.url}
              target={gift.url.startsWith('#') ? undefined : '_blank'}
              rel={gift.url.startsWith('#') ? undefined : 'noopener noreferrer'}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between rounded-3xl bg-parchment border border-gold/40 p-7 shadow-sm transition-colors hover:border-emerald"
            >
              <div>
                <div className="text-3xl mb-4" aria-hidden="true">
                  {gift.icon}
                </div>
                <h3 className="font-display text-xl text-ink mb-2 group-hover:text-emerald transition-colors">
                  {gift.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">{gift.description}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-dim group-hover:text-emerald">
                <span>View Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.a>
          ))}
        </div>

        <p className="text-sm text-muted text-center max-w-xl mx-auto">{note}</p>
      </div>
    </section>
  )
}
