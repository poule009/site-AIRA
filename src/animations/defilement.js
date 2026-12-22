// Défilement doux à la molette (comme une glissade qui ralentit). Le tactile reste celui du téléphone.
import Lenis from './lenis/lenis.js'
import './lenis/lenis.css'

let lenis = null

export function installerDefilement() {
  // Sur téléphone (moins de 1100 px), défilement normal : la glissade faisait trembler la barre du haut.
  if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 1099px)').matches) return () => {}
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.11,
    allowNestedScroll: true, // les listes et fenêtres qui défilent gardent leur propre défilement
    prevent: () => document.body.style.overflow === 'hidden', // menu ouvert : la page ne bouge pas
  })
  return () => { lenis.destroy(); lenis = null }
}

// Changement de page : on arrive en haut tout de suite, sans glissade héritée de la page d'avant.
export function allerEnHaut() {
  if (lenis) { lenis.resize(); lenis.scrollTo(0, { immediate: true, force: true }) }
  window.scrollTo({ top: 0, behavior: 'instant' })
}
