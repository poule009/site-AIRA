// Une page ordinateur est dessinée sur 1440 px. En dessous, on la réduit.
// Au-dessus, elle s'étend jusqu'à 240 px de plus (les colonnes s'écartent), puis se centre.
export const LARGEUR = 1440
const ETENDUE_MAX = 240

export function mesure(fluide = false) {
  const vw = Math.max(document.documentElement.clientWidth, 1)
  const echelle = Math.min(vw / LARGEUR, 1)
  const etendue = fluide ? Math.min(Math.max(vw - LARGEUR, 0), ETENDUE_MAX) : 0
  return { vw, echelle, etendue, decalage: Math.max(vw - LARGEUR - etendue, 0) / 2 }
}

// Les menus fixes lisent ces deux variables pour suivre la page affichée.
export function definir({ etendue, decalage }) {
  const s = document.documentElement.style
  s.setProperty('--aira-e', `${etendue}px`)
  s.setProperty('--aira-dec', `${decalage}px`)
}
