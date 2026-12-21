// Règles d'extension de l'accueil (ordinateur) : voir bureau/fluide.js.
const regle = (nom, L, T0, W, H, E) => {
  if (/^preuve/.test(nom)) return { etire: 1, dedans: 0 }
  const T = T0 >= 3013 + 1020 ? T0 - 1020 : T0 // l'ajout de la section « preuve sociale » décale tout ce qui est dessous
  if (T < 100) return null // le menu est géré à part (menu fixe)
  if (/^pied-de-page/.test(nom)) return { etire: 1, dedans: 1 }
  if (/^(le-constat-fond|nos-offres-fond|vague-pied|filet-8|cadre-table)/.test(nom)) return { etire: 1 }
  if (/^table-lumineuse/.test(nom)) return { etire: 1, dedans: 1 }
  if (/^pointilles-du-chemin/.test(nom)) {
    const a = 1 + E / 951
    return { left: a * L + (405 + E / 6 - a * 405), width: W * a }
  }
  if (T < 960) return { f: L >= 540 && !/^vague-sous/.test(nom) ? 1 : 0 }
  if (T > 2100 && T < 2950) return { f: L >= 800 ? 1 : 0 }
  if (T > 3100 && T < 3600) return { f: L >= 640 ? 1 : 0 }
  if (T >= 3780 && T < 4440) {
    if (T < 3900) return { f: 0 }
    return { f: L < 400 ? 0 : L < 700 ? 1 / 3 : L < 1000 ? 2 / 3 : 1 }
  }
  if (T > 4600) return { f: L >= 700 ? 1 : 0 }
  return { f: 0 }
}
const interne = (nom, L) => {
  if (nom === 'grille-1') return { grille: 1 }
  if (/^vague-pied/.test(nom)) return { etire: 1 }
  return { f: L >= 600 ? 1 : 0 }
}
export const FLUIDE_ACCUEIL = { regle, interne }
