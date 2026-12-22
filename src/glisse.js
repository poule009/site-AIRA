import { startTransition, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import './glisse.css'

// Retour par un balayage du doigt : le navigateur anime déjà, on n'ajoute rien.
let dejaAnime = false
window.addEventListener('popstate', (e) => { dejaAnime = !!e.hasUAVisualTransition })

// Ce qui reste « la même page » (filtres, onglets, variantes d'une fenêtre) change sans glisser.
const groupe = (p) => {
  if (/^\/travaux(\/(sites|applications))?\/?$/.test(p)) return '/travaux'
  if (p.startsWith('/mon-espace')) return '/mon-espace'
  return null
}

// Renvoie l’adresse à afficher : l’ancienne page se fond dans la nouvelle.
export function useGlisse(famille) {
  const location = useLocation()
  const sens = useNavigationType() === 'POP' ? 'retour' : 'avant'
  const [affiche, setAffiche] = useState(location)
  const arrivee = useRef(null)

  useLayoutEffect(() => {
    if (location === affiche) return
    const a = affiche.pathname
    const b = location.pathname
    const memePage = a === b || famille(a) === famille(b) || (groupe(a) && groupe(a) === groupe(b))
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (memePage || calme || !document.startViewTransition || (sens === 'retour' && dejaAnime)) {
      setAffiche(location)
      return
    }
    const racine = document.documentElement
    racine.dataset.glisse = sens
    // Le navigateur garde l'image de l'ancienne page jusqu'à ce que la nouvelle soit prête.
    const t = document.startViewTransition(() => new Promise((prete) => {
      arrivee.current = prete
      startTransition(() => setAffiche(location))
    }))
    t.finished.finally(() => { delete racine.dataset.glisse })
    t.ready.catch(() => {})
  }, [location])

  useLayoutEffect(() => {
    arrivee.current?.()
    arrivee.current = null
  }, [affiche])

  return affiche
}
