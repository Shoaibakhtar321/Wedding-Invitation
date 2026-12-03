import { type ReactNode } from 'react'
import { colors, spacing, typography, motion } from '../tokens'

export interface ThemeProviderProps {
  children: ReactNode
  theme?: {
    colors?: typeof colors
    spacing?: typeof spacing
    typography?: typeof typography
    motion?: typeof motion
  }
}

export function ThemeProvider({ children, theme }: ThemeProviderProps) {
  const resolvedColors = theme?.colors || colors
  const resolvedSpacing = theme?.spacing || spacing
  const resolvedTypography = theme?.typography || typography
  const resolvedMotion = theme?.motion || motion

  // Set CSS variables for the theme
  const setVariable = (key: string, value: string) => {
    document.documentElement.style.setProperty(key, value)
  }

  setVariable('--color-ink', resolvedColors.ink)
  setVariable('--color-parchment', resolvedColors.parchment)
  setVariable('--color-gold', resolvedColors.gold)
  setVariable('--color-gold-dim', resolvedColors.goldDim)
  setVariable('--color-blush', resolvedColors.blush)
  setVariable('--color-rose', resolvedColors.rose)
  setVariable('--color-sage', resolvedColors.sage)
  setVariable('--color-mist', resolvedColors.mist)
  setVariable('--color-mist-hover', resolvedColors.mistHover)
  setVariable('--spacing-1', resolvedSpacing[1])
  setVariable('--spacing-2', resolvedSpacing[2])
  setVariable('--spacing-3', resolvedSpacing[3])
  setVariable('--spacing-4', resolvedSpacing[4])
  setVariable('--spacing-5', resolvedSpacing[5])
  setVariable('--spacing-6', resolvedSpacing[6])
  setVariable('--spacing-7', resolvedSpacing[7])
  setVariable('--spacing-8', resolvedSpacing[8])
  setVariable('--spacing-9', resolvedSpacing[9])
  setVariable('--spacing-10', resolvedSpacing[10])

  // Typography vars
  Object.entries(resolvedTypography.fontFamily).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--font-${key}`, value)
  })
  Object.entries(resolvedTypography.fontSize).forEach(([key, value]) => {
    const val = value as string
    document.documentElement.style.setProperty(`--font-size-${key}`, val)
  })
  Object.entries(resolvedTypography.fontWeight).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--font-weight-${key}`, String(value))
  })
  Object.entries(resolvedTypography.lineHeight).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--line-height-${key}`, String(value))
  })

  // Motion vars
  document.documentElement.style.setProperty('--transition-duration', String(resolvedMotion.transition.duration))
  document.documentElement.style.setProperty('--transition-easing', resolvedMotion.transition.easing)

  return <>{children}</>
}