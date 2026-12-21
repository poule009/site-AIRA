// Mise en page extensible : les éléments d'une page ordinateur gardent leur dessin, mais les colonnes s'écartent
// quand la fenêtre dépasse 1440 px. Une « règle » dit, pour chaque élément, de combien il se déplace.
//   règle(nom, L, T, W, H, E) → { f }   déplacement = f × E  (0 = reste à gauche, 1 = suit le bord droit)
//                              { etire } largeur + E
//                              { left, width } valeurs imposées
//                              { grille } fond quadrillé qui s'étend
const num = (v) => parseFloat(v) || 0

export function etirer(conteneur, E, regle, interne) {
  const largeurOrig = conteneur.dataset.flW ? num(conteneur.dataset.flW) : num(getComputedStyle(conteneur).width)
  conteneur.dataset.flW = String(largeurOrig)
  if (!conteneur.dataset.flRacine) conteneur.style.width = `${largeurOrig + E}px`
  ;[...conteneur.children].forEach((el) => {
    if (el.classList.contains('ia-menu-fixe')) return
    if (!el.dataset.flL) {
      const cs = getComputedStyle(el)
      if (cs.position !== 'absolute') return
      el.dataset.flL = String(num(cs.left)); el.dataset.flT = String(num(cs.top))
      el.dataset.flW0 = String(num(cs.width)); el.dataset.flH = String(num(cs.height))
    }
    const L = num(el.dataset.flL), T = num(el.dataset.flT), W = num(el.dataset.flW0), H = num(el.dataset.flH)
    const nom = String(el.className).replace(/^[a-z]+__/, '').replace(/ .*/, '')
    const r = regle(nom, L, T, W, H, E)
    if (!r) return
    if (r.left != null) el.style.left = `${r.left}px`
    if (r.width != null) el.style.width = `${r.width}px`
    if (r.f != null) el.style.marginLeft = `${r.f * E}px`
    if (r.etire) {
      if (el.tagName === 'IMG') { el.style.transformOrigin = 'left center'; el.style.transform = `scaleX(${(W + E) / (W || 1)})` } else el.style.width = `${W + E}px`
    }
    if (r.grille) {
      el.style.width = `${W + E}px`
      el.style.background = 'linear-gradient(to right, rgb(28 18 32 / 0.05) 1px, transparent 1px) 40px 0 / 40px 100%, linear-gradient(to bottom, rgb(28 18 32 / 0.05) 1px, transparent 1px) 0 40px / 100% 40px'
      ;[...el.children].forEach((c) => { c.style.display = 'none' })
    }
    if (r.dedans && interne) {
      el.dataset.flRacine = '1'
      etirer(el, E, interne, null)
    }
  })
}

export function nettoyer(conteneur) {
  conteneur.querySelectorAll('[data-fl-l]').forEach((el) => { el.style.marginLeft = ''; el.style.left = ''; el.style.width = ''; el.style.transform = '' })
}
