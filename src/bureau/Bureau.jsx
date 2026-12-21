import { useEffect, useRef, useState } from 'react'
import { LARGEUR, mesure, definir } from './mesure.js'
import { etirer } from './fluide.js'

// Une page « ordinateur » est dessinée sur 1440 px de large : réduite sous 1440, centrée au-dessus.
// Les fonds pleine largeur de la page (bandes sombres, grises…) sont prolongés jusqu'aux bords de la fenêtre.
function bandes(interieur) {
  const racine = interieur.firstElementChild
  if (!racine) return ''
  const couches = []
  const fond = (el) => getComputedStyle(el).backgroundColor
  const transparent = (c) => !c || c === 'rgba(0, 0, 0, 0)' || c === 'transparent'
  if (!transparent(fond(racine))) couches.push(`linear-gradient(${fond(racine)},${fond(racine)}) 0 0 / 100% 100% no-repeat`)
  ;[...racine.children].forEach((el) => {
    if (el.offsetWidth < LARGEUR - 10 || el.offsetHeight < 20) return
    const c = fond(el)
    if (transparent(c)) return
    couches.push(`linear-gradient(${c},${c}) 0 ${el.offsetTop}px / 100% ${el.offsetHeight}px no-repeat`)
  })
  return couches.reverse().join(',')
}

export default function Bureau({ hauteur, fluide, children }) {
  const interieur = useRef(null)
  const [m, setM] = useState(() => mesure(!!fluide))
  const [h, setH] = useState(hauteur)
  const [fonds, setFonds] = useState('')
  useEffect(() => {
    let mo
    const surRedim = () => {
      const nouv = mesure(!!fluide)
      definir(nouv)
      setM(nouv)
      const racine = interieur.current && interieur.current.firstElementChild
      if (fluide && racine) etirer(racine, nouv.etendue, fluide.regle, fluide.interne)
    }
    window.addEventListener('resize', surRedim)
    surRedim()
    // Les liens ajoutés après coup (zones cliquables) suivent les mêmes règles
    const racine0 = interieur.current && interieur.current.firstElementChild
    if (fluide && racine0 && typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(() => { mo.disconnect(); surRedim(); mo.observe(racine0, { childList: true }) })
      mo.observe(racine0, { childList: true })
    }
    let obs
    const maj = () => { if (interieur.current) { setH(interieur.current.offsetHeight); setFonds(bandes(interieur.current)) } }
    if (interieur.current && typeof ResizeObserver !== 'undefined') {
      obs = new ResizeObserver(maj)
      obs.observe(interieur.current)
    }
    maj()
    return () => {
      window.removeEventListener('resize', surRedim)
      obs?.disconnect()
      mo?.disconnect()
      definir({ etendue: 0, decalage: Math.max(document.documentElement.clientWidth - LARGEUR, 0) / 2 })
    }
  }, [])
  return (
    <div style={{ width: '100%', height: h * m.echelle, overflow: 'hidden', position: 'relative', background: m.decalage ? fonds : undefined }}>
      <div ref={interieur} style={{ width: LARGEUR + m.etendue, transform: m.echelle === 1 ? undefined : `scale(${m.echelle})`, transformOrigin: 'top left', position: 'absolute', left: m.decalage, top: 0 }}>{children}</div>
    </div>
  )
}
