import { useEffect, useRef } from 'react'
import './CurseurEau.css'

// Curseur « goutte d'eau » : une goutte de verre qui suit la souris avec un léger retard,
// s'étire quand on bouge vite, grossit sur ce qui se clique et fait une onde au clic.
// Seulement avec une vraie souris, jamais au tactile, et pas si l'utilisateur a demandé moins d'animations.
const CLIQUABLE = 'a,button,[role="button"],[role="link"],summary,label,select,[tabindex]:not([tabindex="-1"]),[class*="loupe"]'
const SAISIE = 'input,textarea,select,[contenteditable="true"]'

export default function CurseurEau() {
  const goutte = useRef(null)
  const couche = useRef(null)
  const gouttes = useRef([])

  useEffect(() => {
    const souris = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!souris.matches || calme.matches) return
    const el = goutte.current
    const blobs = gouttes.current
    const racine = document.documentElement
    let actif = false
    let cible = { x: -100, y: -100 }
    // goutte principale + 3 gouttelettes qui la suivent de plus en plus lentement (la queue du liquide)
    const SUIVI = [0.26, 0.2, 0.16, 0.13]
    const TAILLES = [22, 15, 11, 7]
    let pts = SUIVI.map(() => ({ x: -100, y: -100 }))
    let vit = { x: 0, y: 0 }
    // les gouttelettes sont sur ressort : elles dépassent un peu puis reviennent, comme du liquide qui ondule
    const RESSORT = [0, 0.2, 0.15, 0.11]
    const AMORTI = 0.62
    let vel = SUIVI.map(() => ({ x: 0, y: 0 }))
    let echelle = 1
    let cibleEchelle = 1
    let ecrase = 0
    let raf = 0

    const dessiner = () => {
      raf = 0
      const dx = cible.x - pts[0].x
      const dy = cible.y - pts[0].y
      let bouge = Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1
      pts[0].x += dx * SUIVI[0]
      pts[0].y += dy * SUIVI[0]
      vit.x = dx * SUIVI[0]
      vit.y = dy * SUIVI[0]
      for (let i = 1; i < pts.length; i++) {
        const ex = pts[i - 1].x - pts[i].x
        const ey = pts[i - 1].y - pts[i].y
        vel[i].x = (vel[i].x + ex * RESSORT[i]) * AMORTI
        vel[i].y = (vel[i].y + ey * RESSORT[i]) * AMORTI
        pts[i].x += vel[i].x
        pts[i].y += vel[i].y
        if (Math.abs(ex) > 0.15 || Math.abs(ey) > 0.15 || Math.abs(vel[i].x) > 0.05 || Math.abs(vel[i].y) > 0.05) bouge = true
      }
      echelle += (cibleEchelle - echelle) * 0.2
      ecrase *= 0.8
      const v = Math.min(Math.hypot(vit.x, vit.y) / 16, 1)
      const angle = Math.atan2(vit.y, vit.x)
      const etire = 1 + v * 0.5
      const aplati = 1 - v * 0.3 - ecrase * 0.28
      // la boîte (240 px) suit la goutte principale ; les gouttelettes sont placées par rapport à elle
      el.style.transform = `translate3d(${pts[0].x - 120}px,${pts[0].y - 120}px,0)`
      blobs[0].style.transform =
        `translate(-50%,-50%) rotate(${angle}rad) scale(${echelle * etire},${echelle * aplati}) rotate(${-angle}rad)`
      for (let i = 1; i < pts.length; i++) {
        const ox = Math.max(-100, Math.min(100, pts[i].x - pts[0].x))
        const oy = Math.max(-100, Math.min(100, pts[i].y - pts[0].y))
        // les gouttelettes rétrécissent un peu quand elles s'éloignent (le fil de liquide s'amincit)
        const loin = Math.min(Math.hypot(ox, oy) / 90, 1)
        blobs[i].style.transform = `translate(${ox}px,${oy}px) translate(-50%,-50%) scale(${1 - loin * 0.25})`
      }
      if (bouge || Math.abs(cibleEchelle - echelle) > 0.004 || ecrase > 0.01) raf = requestAnimationFrame(dessiner)
    }
    const lancer = () => { if (!raf) raf = requestAnimationFrame(dessiner) }

    const sur = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      if (!actif) {
        actif = true
        pts = SUIVI.map(() => ({ x: e.clientX, y: e.clientY }))
        vel = SUIVI.map(() => ({ x: 0, y: 0 }))
        racine.classList.add('curseur-eau-actif')
        el.classList.add('curseur-eau__goutte--vue')
      }
      cible = { x: e.clientX, y: e.clientY }
      const t = e.target instanceof Element ? e.target : null
      const saisie = !!(t && t.closest(SAISIE))
      el.classList.toggle('curseur-eau__goutte--cache', saisie)
      cibleEchelle = !saisie && t && t.closest(CLIQUABLE) ? 1.7 : 1
      el.classList.toggle('curseur-eau__goutte--lentille', cibleEchelle > 1)
      lancer()
    }
    const sortie = () => { el.classList.remove('curseur-eau__goutte--vue') ; actif = false; racine.classList.remove('curseur-eau-actif') }
    const clic = (e) => {
      if (e.button !== 0 || !actif) return
      ecrase = 1
      lancer()
      const t = e.target instanceof Element ? e.target : null
      if (t && t.closest(SAISIE)) return
      for (let k = 0; k < 2; k++) {
        const o = document.createElement('span')
        o.className = 'curseur-eau__onde' + (k ? ' curseur-eau__onde--2' : '')
        o.style.left = e.clientX + 'px'
        o.style.top = e.clientY + 'px'
        o.addEventListener('animationend', () => o.remove())
        couche.current.appendChild(o)
      }
    }

    window.addEventListener('pointermove', sur, { passive: true })
    window.addEventListener('pointerdown', clic, { passive: true })
    document.addEventListener('pointerleave', sortie)
    document.documentElement.addEventListener('mouseleave', sortie)
    return () => {
      window.removeEventListener('pointermove', sur)
      window.removeEventListener('pointerdown', clic)
      document.removeEventListener('pointerleave', sortie)
      document.documentElement.removeEventListener('mouseleave', sortie)
      if (raf) cancelAnimationFrame(raf)
      racine.classList.remove('curseur-eau-actif')
    }
  }, [])

  return (
    <div className="curseur-eau" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }} focusable="false">
        <defs>
          {/* effet « goutte qui fusionne » : on floute puis on durcit le contour, les formes proches se soudent */}
          <filter id="curseur-goo" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="240" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.6" result="flou" />
            <feColorMatrix in="flou" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
          </filter>
        </defs>
      </svg>
      <div ref={couche} className="curseur-eau__couche" />
      <div ref={goutte} className="curseur-eau__goutte">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} ref={(n) => (gouttes.current[i] = n)} className={'curseur-eau__blob curseur-eau__blob--' + i} />
        ))}
      </div>
    </div>
  )
}
