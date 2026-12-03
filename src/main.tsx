import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, ReducedMotionProvider } from '@/providers'
import { InvitationApp } from '@/app/InvitationApp'
import './index.css'

const root = createRoot(document.getElementById('root')!)

root.render(
  <StrictMode>
    <ThemeProvider>
      <ReducedMotionProvider>
        <InvitationApp />
      </ReducedMotionProvider>
    </ThemeProvider>
  </StrictMode>
)
