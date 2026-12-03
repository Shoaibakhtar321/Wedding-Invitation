import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface FloatingElement {
  id: number
  left: string
  size: number
  duration: number
  delay: number
  type: 'heart' | 'petal' | 'sparkle'
  color: string
}

const ELEMENTS: FloatingElement[] = [
  { id: 1, left: '8%', size: 14, duration: 14, delay: 0, type: 'heart', color: '#9B1B30' },
  { id: 2, left: '18%', size: 10, duration: 17, delay: 2.5, type: 'sparkle', color: '#C6A15B' },
  { id: 3, left: '28%', size: 16, duration: 15, delay: 1.2, type: 'petal', color: '#B83248' },
  { id: 4, left: '42%', size: 12, duration: 18, delay: 4, type: 'heart', color: '#C6A15B' },
  { id: 5, left: '56%', size: 15, duration: 16, delay: 0.8, type: 'petal', color: '#9B1B30' },
  { id: 6, left: '68%', size: 11, duration: 19, delay: 3.2, type: 'sparkle', color: '#E5D3A3' },
  { id: 7, left: '79%', size: 14, duration: 14.5, delay: 1.8, type: 'heart', color: '#9B1B30' },
  { id: 8, left: '90%', size: 12, duration: 16.5, delay: 2.8, type: 'petal', color: '#C6A15B' },
]

/**
 * Subtle, royal animated background scenery with drifting hearts, rose petals, and gold sparkles.
 * Automatically disables motion when `prefers-reduced-motion: reduce` is enabled.
 */
export function LoveSceneryBg({
  className = '',
  opacity = 0.28,
}: {
  className?: string
  opacity?: number
}) {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  if (reducedMotion) return null

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      {ELEMENTS.map((el) => (
        <motion.div
          key={el.id}
          initial={{ y: '105%', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['105%', '-15%'],
            x: [0, el.id % 2 === 0 ? 18 : -18, 0],
            rotate: [0, el.id % 2 === 0 ? 20 : -20, 0],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: el.left,
            width: el.size,
            height: el.size,
          }}
        >
          {el.type === 'heart' && (
            <svg viewBox="0 0 24 24" fill={el.color} className="w-full h-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {el.type === 'petal' && (
            <svg viewBox="0 0 24 24" fill={el.color} className="w-full h-full">
              <path d="M12 2C7 7 5 12 7 17c1.5 3.5 5 5 5 5s3.5-1.5 5-5c2-5 0-10-5-15z" />
            </svg>
          )}
          {el.type === 'sparkle' && (
            <svg viewBox="0 0 24 24" fill={el.color} className="w-full h-full">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  )
}
