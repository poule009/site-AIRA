import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './animations.css'
import './vie.css'

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const bureau = () => window.matchMedia('(min-width: 1100px)').matches

// Racines des pages ordinateur : les blocs enfants apparaissent quand on arrive dessus.
const RACINES = '[class$="__racine"], .acc-b'
const IGNORE = /(^|\s)ia-|menu|voile|fond|calque|pied-de-page/

function preparer() {
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return
      obs.unobserve(e.target)
      e.target.classList.add('rv--vu')
      setTimeout(() => e.target.classList.remove('rv', 'rv--vu'), 1100)
    })
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
  let rang = 0
  document.querySelectorAll(RACINES).forEach((racine) => {
    if (racine.closest('.ia-menu-fixe')) return
    const largeur = racine.getBoundingClientRect().width
    ;[...racine.children].forEach((el) => {
      if (IGNORE.test(el.className || '')) return
      const r = el.getBoundingClientRect()
      if (r.height < 24 || r.width > largeur * 0.97) return
      el.classList.add('rv')
      el.style.setProperty('--rv-delai', `${Math.min(rang++, 6) * 70}ms`)
      obs.observe(el)
    })
  })
  return () => obs.disconnect()
}

export default function Animations() {
  const { pathname } = useLocation()

  // Transition douce entre deux pages
  useLayoutEffect(() => {
    if (reduit()) return undefined
    const app = document.querySelector('.app')
    if (!app) return undefined
    app.classList.remove('app--entree')
    void app.offsetWidth
    app.classList.add('app--entree')
    const t = setTimeout(() => app.classList.remove('app--entree'), 360)
    return () => clearTimeout(t)
  }, [pathname])

  // Apparition des sections au défilement (version ordinateur)
  useLayoutEffect(() => {
    if (reduit() || !bureau()) return undefined
    return preparer()
  }, [pathname])

  // Les fenêtres ouvertes sans changer d'adresse (feuilles mobiles) sont animées en CSS ; rien à faire ici.
  useEffect(() => undefined, [])
  return null
}
