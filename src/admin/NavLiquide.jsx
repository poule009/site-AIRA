import { useEffect, useId, useLayoutEffect, useRef } from 'react'

// Le menu de l'administration : le même filtre liquide que la page Travaux (FiltreLiquide.jsx),
// couché à la verticale sur ordinateur, et en rangée sur téléphone.
const ressort = (x, k, z) => ({ x, v: 0, k, z })
function avancer(r, cible, dt) {
  r.v += ((cible - r.x) * r.k - r.v * 2 * r.z * Math.sqrt(r.k)) * dt
  r.x += r.v * dt
}

export default function NavLiquide({ groupes, choix, aller, compte }) {
  const id = 'goutte-nav-' + useId().replace(/:/g, '')
  const boite = useRef(null)
  const etat = useRef(null)
  const image = useRef(0)

  const mesurer = () => {
    const nav = boite.current, b = nav?.querySelector(`button[data-k="${choix}"]`)
    if (!b) return null
    const cs = getComputedStyle(nav), ax = cs.flexDirection.startsWith('row') && cs.display.includes('flex') ? 'x' : 'y'
    return ax === 'x'
      ? { ax, g: b.offsetLeft, d: b.offsetLeft + b.offsetWidth, c: b.offsetTop, t: b.offsetHeight, len: b.offsetHeight }
      : { ax, g: b.offsetTop, d: b.offsetTop + b.offsetHeight, c: b.offsetLeft, t: b.offsetWidth, len: b.offsetHeight }
  }

  const peindre = (c) => {
    const e = etat.current, nav = boite.current
    const gouttes = nav.querySelectorAll('.adn-goo i'), calque = nav.querySelector('.adn-calque'), goo = nav.querySelector('.adn-goo')
    // en rangée, le menu défile : la bulle et le texte blanc couvrent toute sa largeur
    const large = c.ax === 'x' ? nav.scrollWidth : null
    goo.style.width = large ? large + 28 + 'px' : ''; goo.style.right = large ? 'auto' : ''
    calque.style.width = large ? large + 'px' : ''; calque.style.right = large ? 'auto' : ''
    const g = e.g.x, l = Math.max(e.d.x - g, c.len * 0.6)
    const ep = c.t * Math.max(c.ax === 'x' ? 0.62 : 0.9, 1 - Math.max(0, l - (c.d - c.g)) / 420)
    const cr = c.c + (c.t - ep) / 2, O = 14
    const pos = (s, debut, long, trav, epais) => {
      if (c.ax === 'x') { s.left = debut + O + 'px'; s.width = long + 'px'; s.top = trav + O + 'px'; s.height = epais + 'px' }
      else { s.top = debut + O + 'px'; s.height = long + 'px'; s.left = trav + O + 'px'; s.width = epais + 'px' }
    }
    pos(gouttes[0].style, g, l, cr, ep)
    e.gouttes.forEach((goutte, i) => { const t = c.len * [0.62, 0.46, 0.3][i], m = c.c + c.t / 2; pos(gouttes[i + 1].style, goutte.x - t / 2, t, m - t / 2, t) })
    const W = calque.offsetWidth, H = calque.offsetHeight, r = c.ax === 'x' ? 999 : 21
    calque.style.clipPath = c.ax === 'x'
      ? `inset(${cr}px ${W - (g + l)}px ${H - (cr + ep)}px ${g}px round ${r}px)`
      : `inset(${g}px ${W - (cr + ep)}px ${H - (g + l)}px ${cr}px round ${r}px)`
  }

  const poser = () => {
    const c = mesurer()
    if (!c) return
    const m = (c.g + c.d) / 2
    etat.current = { ax: c.ax, g: ressort(c.g, 300, 0.8), d: ressort(c.d, 300, 0.8), gouttes: [ressort(m, 110, 0.7), ressort(m, 70, 0.65), ressort(m, 45, 0.6)] }
    peindre(c)
  }

  useLayoutEffect(() => {
    const e = etat.current, c = mesurer()
    if (!c) return
    // sur téléphone, le menu défile pour montrer la page choisie
    const nav = boite.current
    const montrer = (vite) => { if (c.ax === 'x' && nav.scrollWidth > nav.clientWidth + 2) nav.scrollTo({ left: c.g - nav.clientWidth / 2 + (c.d - c.g) / 2, behavior: vite ? 'auto' : 'smooth' }) }
    if (!e || e.ax !== c.ax || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { poser(); montrer(true); return }
    const loin = (c.g + c.d) / 2 > (e.g.x + e.d.x) / 2
    e.g.k = loin ? 75 : 340; e.g.z = loin ? 0.78 : 0.66
    e.d.k = loin ? 340 : 75; e.d.z = loin ? 0.66 : 0.78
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
      if (reste > 0.5) image.current = requestAnimationFrame(boucle)
    }
    cancelAnimationFrame(image.current)
    image.current = requestAnimationFrame(boucle)
    montrer(false)
  }, [choix])

  useEffect(() => {
    const obs = new ResizeObserver(() => { cancelAnimationFrame(image.current); poser() })
    obs.observe(boite.current)
    document.fonts?.ready.then(() => boite.current && poser())
    return () => { obs.disconnect(); cancelAnimationFrame(image.current) }
  }, [])

  const contenu = (actif) => groupes.map(([groupe, liens]) => [
    groupe && <p key={'p' + groupe}>{groupe}</p>,
    ...liens.map(([k, label, icone, autre]) => {
      const n = compte(k)
      const corps = <>{icone}<span className="adn-nom">{label}</span>{n > 0 && <span className="adn-n">{n}</span>}</>
      return actif
        ? <button type="button" key={k} data-k={k} className={k === choix ? 'on' : ''} aria-current={k === choix ? 'page' : undefined} onClick={() => (autre ? autre() : aller(k))}>{corps}</button>
        : <span key={k} className="adn-faux">{corps}</span>
    }),
  ])

  return (
    <nav ref={boite} className="adn" aria-label="Administration">
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -10" />
        </filter>
      </svg>
      <div className="adn-goo" style={{ filter: `url(#${id})` }} aria-hidden="true"><i /><i /><i /><i /></div>
      {contenu(true)}
      <div className="adn-calque" aria-hidden="true">{contenu(false)}</div>
    </nav>
  )
}
