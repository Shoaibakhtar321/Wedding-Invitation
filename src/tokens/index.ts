export const colors = {
  ink: '#1A2421',
  parchment: '#F8F3E9',
  cream: '#F1E7D5',
  emerald: '#123D32',
  emeraldRoyal: '#174C3B',
  gold: '#C6A15B',
  goldDim: '#A68341',
  champagne: '#E5D3A3',
  burgundy: '#702D3A',
  blush: '#E5D3A3',
  rose: '#702D3A',
  sage: '#174C3B',
  mist: '#F1E7D5',
  mistHover: '#E7DAC2',
} as const

export const spacing = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.5rem',
  6: '1.75rem',
  7: '2rem',
  8: '2.5rem',
  9: '3rem',
  10: '4rem',
} as const

export const typography = {
  fontFamily: {
    display: "'Playfair Display', Georgia, serif",
    ui: "'Lato', -apple-system, BlinkMacSystemFont, sans-serif",
    urdu: "'Noto Nastaliq Urdu', serif",
    arabic: "'Amiri', serif",
  },
  fontSize: {
    displayXL: 'clamp(3.25rem, 7vw, 6.25rem)',
    displayLG: 'clamp(2.25rem, 5vw, 4rem)',
    h1: 'clamp(2rem, 4vw, 3rem)',
    h2: '1.75rem',
    h3: '1.25rem',
    body: '1rem',
    small: '0.875rem',
  },
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
  lineHeight: {
    none: '1',
    tight: '1.1',
    relaxed: '1.25',
    body: '1.65',
    display: '1.1',
  },
} as const

export const motion = {
  reduced: '(prefers-reduced-motion: reduce)',
  transition: {
    duration: 0.35,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const
