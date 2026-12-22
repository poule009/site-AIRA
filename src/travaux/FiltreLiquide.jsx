import { Link } from 'react-router-dom'
import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import './travaux-filtre.css'

// Filtre « liquide » : les deux bords de la bulle ont chacun leur ressort.
// Le bord de tête part vite, l'autre traîne avec quelques gouttes, puis tout se rassemble.
const ressort = (x, k, z) => ({ x, v: 0, k, z })
function avancer(r, cible, dt) {
  r.v += ((cible - r.x) * r.k - r.v * 2 * r.z * Math.sqrt(r.k)) * dt
  r.x += r.v * dt
}

export default function FiltreLiquide({ options, choix, onChoix, variante, depart, nom: titre = 'Filtrer les projets' }) {
  const id = 'goutte-' + useId().replace(/:/g, '')
  const boite = useRef(null)
  const etat = useRef(null)
  const actif = useRef(depart ?? choix)
  const enCours = useRef(false)
  const image = useRef(0)

  const mesurer = () => {
    const b = boite.current?.querySelector(`[data-f="${actif.current}"]`)
    return b && { g: b.offsetLeft, d: b.offsetLeft + b.offsetWidth, haut: b.offsetTop, h: b.offsetHeight }
  }

  const peindre = (c) => {
    const e = etat.current
    const gouttes = boite.current.querySelectorAll('.fl__goo i')
    const calque = boite.current.querySelector('.fl__calque')
    const g = e.g.x
    const l = Math.max(e.d.x - g, c.h * 0.6)
    const h = c.h * Math.max(0.62, 1 - Math.max(0, l - (c.d - c.g)) / 420)
    const bulle = gouttes[0].style
    bulle.left = g + 14 + 'px'; bulle.width = l + 'px'; bulle.top = c.haut + 14 + (c.h - h) / 2 + 'px'; bulle.height = h + 'px'
    e.gouttes.forEach((goutte, i) => {
      const t = c.h * [0.62, 0.46, 0.3][i]
      const s = gouttes[i + 1].style
      s.width = s.height = t + 'px'; s.left = goutte.x + 14 - t / 2 + 'px'; s.top = c.haut + 14 + (c.h - t) / 2 + 'px'
    })
    // le texte change de couleur exactement là où passe la bulle
    calque.style.clipPath = `inset(${(c.h - h) / 2}px ${calque.offsetWidth - (g - calque.offsetLeft + l)}px ${(c.h - h) / 2}px ${g - calque.offsetLeft}px round 999px)`
  }

  const poser = () => {
    const c = mesurer()
    if (!c || enCours.current) return
    const milieu = (c.g + c.d) / 2
    etat.current = { g: ressort(c.g, 300, 0.8), d: ressort(c.d, 300, 0.8), gouttes: [ressort(milieu, 110, 0.7), ressort(milieu, 70, 0.65), ressort(milieu, 45, 0.6)] }
    peindre(c)
  }

  useLayoutEffect(() => {
    if (!etat.current && depart && depart !== choix) poser()
    actif.current = choix
    const e = etat.current
    const c = mesurer()
    if (!c) return
    if (!e || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { poser(); return }
    const versLaDroite = (c.g + c.d) / 2 > (e.g.x + e.d.x) / 2
    e.g.k = versLaDroite ? 75 : 340; e.g.z = versLaDroite ? 0.78 : 0.66
    e.d.k = versLaDroite ? 340 : 75; e.d.z = versLaDroite ? 0.66 : 0.78
    let avant = performance.now()
    const boucle = (maintenant) => {
      const dt = Math.min(0.032, Math.max(0, maintenant - avant) / 1000)
      avant = maintenant
      const cible = mesurer()
      if (!cible) return
      for (let n = 0; n < 4; n++) {
        avancer(e.g, cible.g, dt / 4); avancer(e.d, cible.d, dt / 4)
        e.gouttes.forEach((g) => avancer(g, (e.g.x + e.d.x) / 2, dt / 4))
      }
      peindre(cible)
      const reste = Math.abs(e.g.x - cible.g) + Math.abs(e.d.x - cible.d) + Math.abs(e.g.v) / 20 + Math.abs(e.d.v) / 20 + Math.abs(e.gouttes[2].x - (cible.g + cible.d) / 2)
      enCours.current = reste > 0.5
      if (enCours.current) image.current = requestAnimationFrame(boucle)
    }
    cancelAnimationFrame(image.current)
    enCours.current = true
    image.current = requestAnimationFrame(boucle)
  }, [choix])

  useEffect(() => {
    const obs = new ResizeObserver(poser)
    obs.observe(boite.current)
    document.fonts?.ready.then(() => boite.current && poser())
    return () => { obs.disconnect(); cancelAnimationFrame(image.current); enCours.current = false }
  }, [])

  return (
    <div ref={boite} className={'fl fl--' + variante + (choix ? '' : ' fl--vide')} role="group" aria-label={titre}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10" />
        </filter>
      </svg>
      <div className="fl__fond" />
      <div className="fl__goo" style={{ filter: `url(#${id})` }} aria-hidden="true"><i /><i /><i /><i /></div>
      {options.map(([cle, nom, vers]) => vers
        ? <Link key={cle} to={vers} data-f={cle} aria-current={cle === choix ? 'page' : undefined}>{nom}</Link>
        : <button key={cle} type="button" data-f={cle} aria-pressed={cle === choix} onClick={() => onChoix(cle)}>{nom}</button>)}
      <div className="fl__calque" aria-hidden="true">{options.map(([cle, nom]) => <span key={cle}>{nom}</span>)}</div>
    </div>
  )
}
