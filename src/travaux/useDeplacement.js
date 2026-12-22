import { useLayoutEffect, useRef } from 'react'

// Les cartes glissent de leur ancienne place vers la nouvelle quand le filtre change.
export default function useDeplacement(choix) {
  const zone = useRef(null)
  const avant = useRef(null)
  const cartes = () => [...zone.current.querySelectorAll('[data-carte]')]
  const memoriser = () => { avant.current = new Map(cartes().map((c) => [c, c.getBoundingClientRect()])) }

  useLayoutEffect(() => {
    if (!avant.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const echelle = zone.current.getBoundingClientRect().width / zone.current.offsetWidth || 1
    cartes().forEach((carte) => {
      const a = avant.current.get(carte)
      if (!a) return
      const b = carte.getBoundingClientRect()
      const x = (a.left + a.width / 2 - b.left - b.width / 2) / echelle
      const y = (a.top + a.height / 2 - b.top - b.height / 2) / echelle
      if (x || y) carte.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.65,0,.2,1)' })
    })
    avant.current = null
  }, [choix])

  return [zone, memoriser]
}
