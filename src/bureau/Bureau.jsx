import { useEffect, useRef, useState } from 'react'

const LARGEUR = 1440

// Une page « ordinateur » est dessinée sur 1440 px de large : on la met à l'échelle de la fenêtre.
export default function Bureau({ hauteur, children }) {
  const interieur = useRef(null)
  const lire = () => Math.max(document.documentElement.clientWidth, 1) / LARGEUR
  const [echelle, setEchelle] = useState(lire)
  const [h, setH] = useState(hauteur)
  useEffect(() => {
    const surRedim = () => setEchelle(lire())
    window.addEventListener('resize', surRedim)
    surRedim()
    let obs
    if (interieur.current && typeof ResizeObserver !== 'undefined') {
      obs = new ResizeObserver(() => interieur.current && setH(interieur.current.offsetHeight))
      obs.observe(interieur.current)
      setH(interieur.current.offsetHeight)
    }
    return () => {
      window.removeEventListener('resize', surRedim)
      obs?.disconnect()
    }
  }, [])
  return (
    <div style={{ width: '100%', height: h * echelle, overflow: 'hidden', position: 'relative' }}>
      <div ref={interieur} style={{ width: LARGEUR, transform: `scale(${echelle})`, transformOrigin: 'top left', position: 'absolute', left: 0, top: 0 }}>{children}</div>
    </div>
  )
}
