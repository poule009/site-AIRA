import { useEffect, useRef, useState } from 'react'
import { AVIS } from '../data/preuveSociale.js'
import logoAira from '../assets/svg/logo-aira-d22b11ae.svg'
import './PreuveSociale.css'

// Exemple de démonstration : les entreprises et avis sont fictifs (voir data/preuveSociale.js).
const Logos = ({ cache }) => (
  <div className="preuve__lot" aria-hidden={cache ? 'true' : undefined}>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.500c-5.500 0-9.500 3.200-9.500 7.500 0 2.200 1 3.800 2.600 4.800C8.200 17 7.800 18 7.800 19.200c0 2 1.500 3.200 3.200 3.800-.5 2-1.600 4-3.200 5.500h16.400c-1.600-1.500-2.700-3.500-3.200-5.500 1.700-.6 3.200-1.800 3.200-3.800 0-1.200-.4-2.200-1.300-3.400 1.600-1 2.600-2.600 2.600-4.800 0-4.300-4-7.500-9.500-7.500z" /></svg><span className="preuve__t1">baobab<span className="preuve__leger"> tech</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l11.300 6.500v13L16 29 4.700 22.500v-13z" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinejoin="round" /><path fill="currentColor" d="M16 10.500l5 8.500H11z" /></svg><span className="preuve__t2">TERANGA<span className="preuve__leger preuve__m5"> LABS</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.400" /><path d="M10.500 10.500v11M16 7.500v17M21.500 10.500v11" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" /></svg><span className="preuve__t3">kora</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M21 5v13a6.500 6.500 0 0 1-13 0" stroke="currentColor" strokeWidth="4.600" fill="none" strokeLinecap="round" /><circle cx="9" cy="6" r="2.600" fill="currentColor" /></svg><span className="preuve__t4">Jaaxal</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="8" fill="currentColor" /><path d="M11 22V10l10 12V10" stroke="var(--neutres-fond)" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" /></svg><span className="preuve__t5">nafa<span className="preuve__leger preuve__w4">pay</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M6 21a10 10 0 0 1 20 0z" /><path d="M16 3v4.500M5.500 8.500l3 3M26.500 8.500l-3 3M3 26h26" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" /></svg><span className="preuve__t6">sahel cloud</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="18" width="7" height="10" rx="2" fill="currentColor" /><rect x="12.500" y="11" width="7" height="17" rx="2" fill="currentColor" /><rect x="22" y="4" width="7" height="24" rx="2" fill="currentColor" /></svg><span className="preuve__t7">Liggéey</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.500" fill="none" stroke="currentColor" strokeWidth="2.600" /><circle cx="16" cy="16" r="5.500" fill="currentColor" /></svg><span className="preuve__t8">SOLEIL</span></div>
  </div>
)

const DUREE = 4000 // temps passé sur chaque avis (ms)

// Les avis défilent tout seuls, suivis par les points. On s'arrête dès que la personne regarde de près (souris, doigt, clavier).
function Avis() {
  const liste = useRef(null)
  const enRoute = useRef(0)
  const [actif, setActif] = useState(0)
  const [pause, setPause] = useState(false)
  const [visible, setVisible] = useState(false)

  // Sur téléphone la rangée glisse ; sur ordinateur les trois avis sont à l'écran et seul le point fort change.
  const position = (k) => {
    const l = liste.current
    const c = l.children[k]
    return Math.max(0, Math.min(l.scrollWidth - l.clientWidth, c.offsetLeft - (l.clientWidth - c.offsetWidth) / 2))
  }
  const aller = (k) => {
    setActif(k)
    const l = liste.current
    if (l.scrollWidth - l.clientWidth < 2) return
    clearTimeout(enRoute.current)
    enRoute.current = setTimeout(() => { enRoute.current = 0 }, 800)
    l.scrollTo({ left: position(k), behavior: 'smooth' })
  }
  const surDefilement = () => {
    const l = liste.current
    if (enRoute.current || l.scrollWidth - l.clientWidth < 2) return
    const ecarts = AVIS.map((_, k) => Math.abs(position(k) - l.scrollLeft))
    setActif(ecarts.indexOf(Math.min(...ecarts)))
  }

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    o.observe(liste.current)
    return () => { o.disconnect(); clearTimeout(enRoute.current) }
  }, [])

  useEffect(() => {
    if (pause || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(() => aller((actif + 1) % AVIS.length), DUREE)
    return () => clearTimeout(t)
  }, [actif, pause, visible])

  return (
    <div
      className="preuve__carrousel"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPause(true)}
      onPointerLeave={() => setPause(false)}
      onTouchStart={() => { clearTimeout(enRoute.current); enRoute.current = 0; setPause(true) }}
      onTouchEnd={() => setPause(false)}
      onTouchCancel={() => setPause(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setPause(true)}
      onBlur={() => setPause(false)}
    >
      <div className="preuve__avis" tabIndex={0} role="group" aria-label="Avis" ref={liste} onScroll={surDefilement}>
        {AVIS.map((a, k) => (
          <article className={`preuve__carte${k === actif ? ' est-actif' : ''}`} key={a.nom}>
            <div className="preuve__qui">
              <div className={`preuve__avatar preuve__avatar--${a.ton}`}>{a.init}</div>
              <div className="preuve__id"><span className="preuve__nom">{a.nom}</span><span className="preuve__role">{a.role}</span></div>
            </div>
            <p className="preuve__phrase">{a.texte}</p>
            <div className="preuve__visuel" style={{ background: a.fond }}><img src={a.img} alt={a.alt} loading="lazy" /></div>
            <span className="preuve__projet">{a.projet}</span>
          </article>
        ))}
      </div>
      <div className="preuve__points">
        {AVIS.map((a, k) => (
          <button type="button" key={a.nom} className={`preuve__point${k === actif ? ' est-actif' : ''}`} aria-label={`Voir l’avis de ${a.nom}`} aria-current={k === actif ? 'true' : undefined} onClick={() => aller(k)}><i /></button>
        ))}
      </div>
    </div>
  )
}

export default function PreuveSociale({ bureau = false }) {
  return (
    <section className={`preuve${bureau ? ' preuve--bureau' : ''}`} aria-labelledby="preuve-titre">
      <div className="preuve__entete">
        <div className="preuve__texte">
          <div className="preuve__marque">
            <img src={logoAira} alt="" aria-hidden="true" />
            <span className="preuve__sur-titre">ILS NOUS ONT FAIT CONFIANCE</span>
          </div>
          <h2 id="preuve-titre" className="preuve__titre">Des équipes tech qui livrent plus vite.</h2>
          <p className="preuve__intro">Des écrans complets, testés avant le code. Leurs développeurs n’ont plus à deviner.</p>
        </div>
        <div className="preuve__chiffres">
          <div className="preuve__chiffre preuve__chiffre--sombre"><span className="preuve__nombre">5 / 8</span><span className="preuve__legende">structures où les développeurs dessinent eux-mêmes les écrans</span></div>
          <div className="preuve__chiffre preuve__chiffre--rose"><span className="preuve__nombre">6</span><span className="preuve__legende">projets conçus de la recherche au prototype cliquable</span></div>
        </div>
      </div>
      <div className="preuve__defile" role="group" aria-label="Entreprises partenaires (exemples)">
        <div className="preuve__piste"><Logos /><Logos cache /></div>
      </div>
      <Avis />
    </section>
  )
}
