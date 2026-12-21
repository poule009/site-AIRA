import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/global.css'
import './theme/sombre.css'
import './logo/logoAnime.css'
import { installerLogoAnime } from './logo/logoAnime.js'
import { initTheme } from './theme/theme.js'
import { installerSvgSombre } from './theme/svgSombre.js'
import App from './App.jsx'
import { installerChamps } from './champs.js'

// VITE_HASH_ROUTER=1 : aperçu sur un hébergement statique sans réécriture d'URL
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router basename={import.meta.env.BASE_URL}>
      <App />
    </Router>
  </StrictMode>,
)

initTheme()
installerSvgSombre()
installerLogoAnime()
installerChamps()
