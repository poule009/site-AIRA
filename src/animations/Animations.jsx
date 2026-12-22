import { useEffect, useLayoutEffect } from 'react'
import './animations.css'
import './vie.css'
import { installerDefilement } from './defilement.js'

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const bureau = () => window.matchMedia('(min-width: 1100px)').matches

// Racines des pages ordinateur : les blocs enfants apparaissent quand on arrive dessus.
const RACINES = '[class$="__racine"], .acc-b'
const IGNORE = /(^|\s)ia-|menu|voile|fond|calque|pied-de-page|(^|\s)preuve(\s|$)/
// La section « preuve sociale » occupe toute la largeur : on anime ses blocs un par un.
const PREUVE = '.preuve__entete, .preuve__defile, .preuve__carte'
const PAS = 90 // décalage entre deux blocs qui arrivent ensemble (ms)

function preparer() {
  const suivis = new Set()
  const minuteries = []
  const montrer = (els) => {
    // Les blocs qui arrivent en même temps se suivent de haut en bas, puis de gauche à droite.
    els
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .sort((a, b) => Math.round(a.r.top / 80) - Math.round(b.r.top / 80) || a.r.left - b.r.left)
      .forEach(({ el }, i) => {
        obs.unobserve(el)
        suivis.delete(el)
        const delai = Math.min(i, 5) * PAS
        el.style.setProperty('--rv-delai', `${delai}ms`)
        el.classList.add('rv--vu')
        minuteries.push(setTimeout(() => el.classList.remove('rv', 'rv--vu'), delai + 950))
      })
  }
  const obs = new IntersectionObserver(
    (entrees) => montrer(entrees.filter((e) => e.isIntersecting).map((e) => e.target)),
    { threshold: 0, rootMargin: '0px 0px -8% 0px' },
  )
  // Ce qui est visible en arrivant sur la page s'affiche tel quel : seul ce qui est plus bas apparaît au défilement.
  const suivre = (el) => {
    if (el.getBoundingClientRect().top + window.scrollY < window.innerHeight) return
    el.classList.add('rv'); suivis.add(el); obs.observe(el)
  }

  document.querySelectorAll(RACINES).forEach((racine) => {
    if (racine.closest('.ia-menu-fixe')) return
    const largeur = racine.getBoundingClientRect().width
    ;[...racine.children].forEach((el) => {
      if (IGNORE.test(el.getAttribute('class') || '')) return
      const r = el.getBoundingClientRect()
      if (r.height < 24 || r.width > largeur * 0.97) return
      suivre(el)
    })
    racine.querySelectorAll(PREUVE).forEach(suivre)
  })

  // Tout en bas de la page, rien ne doit rester caché.
  const auBout = () => {
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4 && suivis.size) montrer([...suivis])
  }
  window.addEventListener('scroll', auBout, { passive: true })

  return () => {
    obs.disconnect()
    window.removeEventListener('scroll', auBout)
    minuteries.forEach(clearTimeout)
    document.querySelectorAll('.rv').forEach((el) => el.classList.remove('rv', 'rv--vu'))
  }
}

export default function Animations({ pathname }) {

  useEffect(() => installerDefilement(), [])

  // Apparition des sections au défilement (version ordinateur)
  useLayoutEffect(() => {
    if (reduit() || !bureau()) return undefined
    return preparer()
  }, [pathname])
  return null
}
