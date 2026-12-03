import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { weddingConfig, type StoryChapter } from '@/config/wedding.config'
import { OrnamentalDivider } from '@/app/components/IslamicOrnaments'

gsap.registerPlugin(ScrollTrigger)

interface StorySectionProps {
  heading?: string
  subheading?: string
  chapters?: StoryChapter[]
}

export const StorySection = ({
  heading = weddingConfig.story.heading,
  subheading = weddingConfig.story.subheading,
  chapters = weddingConfig.story.chapters,
}: StorySectionProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      chapters.forEach((_, index) => {
        const image = sectionRef.current?.querySelectorAll('.story-image')[index] as HTMLDivElement | null
        const text = sectionRef.current?.querySelectorAll('.story-text')[index] as HTMLDivElement | null

        if (image && !reducedMotion) {
          gsap.from(image, {
            opacity: 0,
            scale: 1.03,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: image,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })
        }

        if (text && !reducedMotion) {
          gsap.from(text, {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: text,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [chapters])

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set(prev).add(index))
  }

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-parchment"
      aria-labelledby="story-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display italic text-lg text-gold mb-2">Written in the stars</p>
          <h2 id="story-heading" className="font-display text-4xl sm:text-5xl text-ink mb-4">
            {heading}
          </h2>
          <OrnamentalDivider className="mb-4" />
          <p className="text-muted text-lg">{subheading}</p>
        </div>

        <div className="space-y-20 sm:space-y-24">
          {chapters.map((chapter, index) => {
            const isReversed = chapter.reverse ?? index % 2 === 1
            return (
              <div
                key={chapter.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`story-image lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative p-2.5 mughal-arch border border-gold/50 bg-cream/60 shadow-lg shadow-emerald/5">
                    <div className="overflow-hidden mughal-arch bg-mist aspect-[4/5] border border-gold/25">
                      <img
                        src={chapter.image}
                        alt={chapter.title}
                        loading="lazy"
                        onLoad={() => handleImageLoad(index)}
                        className={`w-full h-full object-cover transition-opacity duration-700 ${
                          loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`story-text lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {chapter.date && (
                    <span className="inline-block font-display italic text-lg text-gold-dim mb-2">
                      {chapter.date}
                    </span>
                  )}
                  <h3 className="font-display text-3xl text-ink mb-4">{chapter.title}</h3>
                  <p className="text-muted text-lg leading-relaxed">{chapter.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
