import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { weddingConfig, type GalleryImage } from '@/config/wedding.config'
import { OrnamentalDivider } from '@/app/components/IslamicOrnaments'

interface GallerySectionProps {
  heading?: string
  subheading?: string
  images?: GalleryImage[]
}

export const GallerySection = ({
  heading = weddingConfig.gallery.heading,
  subheading = weddingConfig.gallery.subheading,
  images = weddingConfig.gallery.images,
}: GallerySectionProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set(prev).add(index))
  }

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const navigateLightbox = (direction: number) => {
    setLightboxIndex((prev) => (prev + direction + images.length) % images.length)
  }

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') navigateLightbox(-1)
      if (e.key === 'ArrowRight') navigateLightbox(1)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, images.length])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-cream/75 border-y border-gold/25"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display italic text-lg text-gold-dim mb-2">Cherished keepsakes</p>
          <h2 id="gallery-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {images.map((img, index) => {
            const isArch = index % 3 === 1
            return (
              <motion.button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => openLightbox(index)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`group relative overflow-hidden bg-mist aspect-[4/5] text-left shadow-md shadow-emerald/5 border border-gold/45 focus-visible:ring-2 focus-visible:ring-gold ${
                  isArch ? 'mughal-arch' : 'rounded-3xl'
                }`}
                aria-label={`View photo: ${img.caption || img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  onLoad={() => handleImageLoad(index)}
                  className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
                    loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald/90 via-emerald/45 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.caption && <p className="text-parchment font-medium text-sm">{img.caption}</p>}
                  {img.credit && <p className="text-champagne text-xs mt-0.5">{img.credit}</p>}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && images[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-emerald/95 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 rounded-full bg-parchment/15 p-3 text-parchment hover:bg-parchment/25 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                navigateLightbox(-1)
              }}
              className="absolute left-4 sm:left-8 rounded-full bg-parchment/15 p-3 text-parchment hover:bg-parchment/25 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-h-[75vh] w-auto rounded-2xl border border-gold/40 object-contain shadow-2xl"
              />
              {images[lightboxIndex].caption && (
                <p className="mt-4 text-champagne text-center text-sm sm:text-base">
                  {images[lightboxIndex].caption}
                </p>
              )}
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                navigateLightbox(1)
              }}
              className="absolute right-4 sm:right-8 rounded-full bg-parchment/15 p-3 text-parchment hover:bg-parchment/25 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
