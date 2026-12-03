import { useEffect, useState } from 'react'
import { type ReactNode } from 'react'

export interface ReducedMotionProviderProps {
  children: ReactNode
  enabled?: boolean
}

export function ReducedMotionProvider({ children, enabled = true }: ReducedMotionProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches || enabled
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(!mediaQuery.matches)

    const listener = () => setReducedMotion(!mediaQuery.matches)
    mediaQuery.addEventListener('change', listener)

    return () => mediaQuery.removeEventListener('change', listener)
  }, [])

  // Inject CSS variable for animation control
  const speed = reducedMotion ? '0ms' : 'var(--transition-duration)'
  document.documentElement.style.setProperty('--transition-speed', speed)

  return <>{children}</>
}