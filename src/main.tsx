import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { MotionGlobalConfig } from 'motion/react'
import '@fontsource-variable/sora'
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import { ContentProvider } from './content/ContentProvider'
import App from './App'

// Si le visiteur a demandé moins d'animations, tout s'affiche immédiatement, sans fondu.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
MotionGlobalConfig.instantAnimations = reduceMotion.matches
reduceMotion.addEventListener('change', (e) => (MotionGlobalConfig.instantAnimations = e.matches))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ContentProvider>
        <App />
      </ContentProvider>
    </BrowserRouter>
  </StrictMode>,
)
