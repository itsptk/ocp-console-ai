import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@patternfly/react-core/dist/styles/base.css'
import './index.css'
import App from './App.tsx'

/** Public asset; respects Vite `base` (e.g. GitLab Pages subpath). */
const siteBgUrl = `${import.meta.env.BASE_URL}openshift-glass-light.png`.replace(/\/{2,}/g, '/')
document.documentElement.style.setProperty('--co-site-bg-image', `url("${siteBgUrl}")`)

const basename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
