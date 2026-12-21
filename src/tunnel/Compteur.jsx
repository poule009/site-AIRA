import { useEffect, useRef, useState } from 'react'
import { fcfa } from './estimation.js'

// Affiche une fourchette (« 775 000 – 925 000 ») en faisant défiler les chiffres jusqu'à leur valeur.
// depuis0 : au premier affichage, on part de zéro ; sinon on part de la valeur précédente.
const NOMBRE = /\d+(?:[\u00A0 ]\d{3})*/g
const reduit = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const lire = (t) => (t.match(NOMBRE) || []).map((x) => parseInt(x.replace(/\D/g, ''), 10))
const MASQUE = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }

export default function Compteur({ texte, depuis0 = false, duree = 800 }) {
  const cible = lire(texte)
  const [vals, setVals] = useState(() => (depuis0 && !reduit() ? cible.map(() => 0) : cible))
  const prec = useRef(vals)
  useEffect(() => {
    if (reduit()) { prec.current = cible; setVals(cible); return undefined }
    const de = prec.current.length === cible.length ? prec.current : cible.map(() => 0)
    const t0 = performance.now()
    let raf
    const pas = (t) => {
      const p = Math.min(1, (t - t0) / duree)
      const e = 1 - Math.pow(1 - p, 3)
      const v = cible.map((c, i) => Math.round(de[i] + (c - de[i]) * e))
      prec.current = v
      setVals(v)
      if (p < 1) raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texte])
  let i = 0
  const affiche = texte.replace(NOMBRE, () => fcfa(vals[i++] ?? 0))
  return (
    <>
      <span aria-hidden="true" style={{ fontVariantNumeric: 'tabular-nums' }}>{affiche}</span>
      <span style={MASQUE}>{texte}</span>
    </>
  )
}
