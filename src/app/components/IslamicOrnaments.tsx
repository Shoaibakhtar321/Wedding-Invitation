import { useId } from 'react'

/**
 * Low-opacity Islamic geometric 8-point star & jaali pattern background.
 */
export function JaaliPatternBg({
  className = '',
  color = '#C6A15B',
  opacity = 0.06,
}: {
  className?: string
  color?: string
  opacity?: number
}) {
  const patternId = useId()

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="0.9">
            {/* Outer diamond */}
            <path d="M32 4 L60 32 L32 60 L4 32 Z" />
            {/* Rotated square forming 8-point star */}
            <rect x="12" y="12" width="40" height="40" />
            {/* Inner octagon / medallion */}
            <circle cx="32" cy="32" r="8" />
            {/* Corner jaali connectors */}
            <path d="M0 0 L12 12 M64 0 L52 12 M0 64 L12 52 M64 64 L52 52" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

/**
 * Antique gold ornamental divider with central 8-point star medallion.
 */
export function OrnamentalDivider({
  className = '',
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  const strokeColor = light ? '#E5D3A3' : '#C6A15B'

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div
        className="h-px w-16 sm:w-24"
        style={{
          background: `linear-gradient(to left, ${strokeColor}, transparent)`,
        }}
      />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={strokeColor}
          fillOpacity="0.15"
        />
        <circle cx="12" cy="12" r="2.2" fill={strokeColor} />
      </svg>
      <div
        className="h-px w-16 sm:w-24"
        style={{
          background: `linear-gradient(to right, ${strokeColor}, transparent)`,
        }}
      />
    </div>
  )
}

/**
 * Mughal-inspired corner ornament for invitation cards.
 */
export function CornerFiligree({
  position,
  color = '#C6A15B',
  className = '',
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  color?: string
  className?: string
}) {
  const rotation = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  }[position]

  const posClass = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-right': 'bottom-3 right-3',
    'bottom-left': 'bottom-3 left-3',
  }[position]

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} ${rotation} ${className}`}
    >
      <path
        d="M3 41V16C3 8.82 8.82 3 16 3H41"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M9 35V18C9 13.03 13.03 9 18 9H35"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M12 12C15 12 17 10 17 7C17 10 19 12 22 12C19 12 17 14 17 17C17 14 15 12 12 12Z"
        fill={color}
        fillOpacity="0.5"
      />
    </svg>
  )
}

/**
 * Subtle crescent moon & star motif for Islamic cultural accents.
 */
export function CrescentMotif({
  className = '',
  color = '#C6A15B',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M17.5 21.5C13.08 21.5 9.5 17.92 9.5 13.5C9.5 9.08 13.08 5.5 17.5 5.5C18.35 5.5 19.17 5.63 19.94 5.88C18.38 4.4 16.28 3.5 13.97 3.5C9.02 3.5 5 7.52 5 12.47C5 17.42 9.02 21.44 13.97 21.44C16.28 21.44 18.38 20.54 19.94 19.06C19.17 19.31 18.35 21.5 17.5 21.5Z"
        fill={color}
        fillOpacity="0.85"
      />
      <path
        d="M20.5 9L21.3 11.2L23.5 12L21.3 12.8L20.5 15L19.7 12.8L17.5 12L19.7 11.2L20.5 9Z"
        fill={color}
      />
    </svg>
  )
}
