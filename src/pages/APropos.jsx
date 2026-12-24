import { useEffect, useRef, useState } from 'react'
import moi from '../assets/img/a49811b113.webp'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svgcc6accde from '../assets/svg/vector-cc6accde.svg'
import './APropos.css'

const PRINCIPES = [
  ['la-clarte-d-abord', 'un-ecran-doit-se-comprendre-', 'La clarté d’abord', 'Un écran doit se comprendre sans explication.'],
  ['le-test-quand-il-compte', 'en-option-des-utilisateurs-m', 'Le test quand il compte', 'En option, des utilisateurs montrent ce qui bloque.'],
  ['aucune-surprise-sur-le-prix', 'il-est-ferme-quand-vous-vali', 'Aucune surprise sur le prix', 'Le prix est ferme dès que vous validez.'],
]

// Les trois cartes défilent toutes seules, suivies par les points. Elles s'arrêtent sous le doigt.
function Principes() {
  const rail = useRef(null)
  const enRoute = useRef(0)
  const [actif, setActif] = useState(0)
  const [pause, setPause] = useState(false)
  const [visible, setVisible] = useState(false)

  const position = (k) => {
    const r = rail.current
    return Math.min(r.scrollWidth - r.clientWidth, r.children[k].offsetLeft - r.children[0].offsetLeft)
  }
  const aller = (k) => {
    setActif(k)
    clearTimeout(enRoute.current)
    enRoute.current = setTimeout(() => { enRoute.current = 0 }, 800)
    rail.current.scrollTo({ left: position(k), behavior: 'smooth' })
  }
  const surDefilement = () => {
    if (enRoute.current) return
    const ecarts = PRINCIPES.map((_, k) => Math.abs(position(k) - rail.current.scrollLeft))
    setActif(ecarts.indexOf(Math.min(...ecarts)))
  }

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 })
    o.observe(rail.current)
    return () => { o.disconnect(); clearTimeout(enRoute.current) }
  }, [])

  useEffect(() => {
    if (pause || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(() => aller((actif + 1) % PRINCIPES.length), 3500)
    return () => clearTimeout(t)
  }, [actif, pause, visible])

  return (
    <>
      <div
        className="apv-rail"
        tabIndex={0}
        ref={rail}
        onScroll={surDefilement}
        onTouchStart={() => { clearTimeout(enRoute.current); enRoute.current = 0; setPause(true) }}
        onTouchEnd={() => setPause(false)}
        onTouchCancel={() => setPause(false)}
      >
        {PRINCIPES.map(([carte, ligne, titre, texte], k) => (
          <div className={`apropos__${carte}-1 apv-carte`} key={carte}><i>{k + 1}</i>
            <p className={`apropos__${carte}-2`}>{titre}</p>
            <p className={`apropos__${ligne}-1`}>{texte}</p>
          </div>
        ))}
      </div>
      <div className="apv-points">
        {PRINCIPES.map(([carte, , titre], k) => (
          <button type="button" key={carte} className={k === actif ? 'est-actif' : undefined} aria-label={`Voir : ${titre}`} aria-current={k === actif ? 'true' : undefined} onClick={() => aller(k)}><i /></button>
        ))}
      </div>
    </>
  )
}

export default function APropos() {
  return (
    <main className="apropos__racine">
      <div className="apropos__introduction-1">
        <h1 className="apropos__nous-sommes-aira-1">{"Nous sommes AIRA."}</h1>
        <div className="apropos__trait-en-vague-1">
          <img className="apropos__vector-1" src={svgcc6accde} alt="" aria-hidden="true" />
        </div>
        <div className="apropos__espace-1" aria-hidden="true" />
        <p className="apropos__l-equipe-design-externe-des--1">{"L’équipe design externe des agences tech au Sénégal."}</p>
        <div className="apropos__espace-2" aria-hidden="true" />
        <figure className="apv-moi">
          <img src={moi} alt="El Hadji Malick Aidara Badiane" />
          <figcaption><b>El Hadji Malick Aidara Badiane</b><span>Fondateur, designer UI/UX à Dakar</span></figcaption>
        </figure>
      </div>
      <div className="apropos__vague-de-section-1">
        <img className="apropos__vector-2" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="apropos__mission-1">
        <p className="apropos__notre-mission-1">{"Notre mission"}</p>
        <div className="apropos__espace-3" aria-hidden="true" />
        <h2 className="apropos__que-chaque-ecran-livre-soit--1">Que chaque écran livré soit <span className="apv-rond">clair<svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path d="M96 8C70 1 22 3 8 18C-4 34 30 47 66 46C100 45 119 33 115 22C110 9 84 4 46 7" /></svg></span> pour celui qui l’utilise.</h2>
      </div>
      <div className="apropos__vague-de-section-2">
        <img className="apropos__vector-3" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="apv-pourquoi">
        <h2 className="apropos__pourquoi-aira-2">Pourquoi AIRA.</h2>
        <div className="apv-chiffres">
          <p><b>5<small>/8</small></b><span>structures font dessiner les écrans par leurs développeurs</span></p>
          <p><b>6<small>/8</small></b><span>corrigent des écrans après la livraison</span></p>
        </div>
        <p className="apropos__questionnaire-aira-28-octobr-1">Questionnaire AIRA, 8 structures, 28 octobre au 5 novembre 2026. Une tendance seulement.</p>
      </div>
      <div className="apv-guide">
        <h2 className="apropos__ce-qui-nous-guide-1">Ce qui nous guide.</h2>
        <Principes />
      </div>
    </main>
  )
}
