// Calcul de la fourchette estimative du tunnel de devis (4 étapes).
// Principe repris du canevas : base de travail = nombre d'écrans × prix par écran,
// marge d'estimation de ± 15 % de cette base, puis ajouts fixes (charte, design system…).
export const NBSP = '\u00A0'
export const fcfa = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)
export const fourchette = (bas, haut) => `${fcfa(bas)} – ${fcfa(haut)}`

export const MARGE = 0.15

export const PRESTATIONS = [
  { id: 'creation', nom: 'Création complète', detail: 'Partir de zéro.', coef: 1 },
  { id: 'refonte', nom: 'Refonte d’existant', detail: 'Améliorer ce qui existe déjà.', coef: 1 },
  { id: 'audit', nom: 'Audit UX', detail: 'Un regard d’expert sur votre produit.', coef: 0.4 },
  { id: 'design-system', nom: 'Design system seul', detail: 'Composants et règles réutilisables.', coef: 0.6 },
]

export const VOLUMES = [
  { id: '1-5', libelle: '1 à 5', ecrans: 3 },
  { id: '6-15', libelle: '6 à 15', ecrans: 10 },
  { id: '16-30', libelle: '16 à 30', ecrans: 23 },
  { id: '30+', libelle: 'Plus de 30', ecrans: 35 },
]

export const COMPLEXITES = [
  { id: 'simple', nom: 'Simple', detail: 'Site vitrine, pages informatives', detailLong: 'Site vitrine, pages informatives.', prix: 25000 },
  { id: 'intermediaire', nom: 'Intermédiaire', detail: 'Application métier, espace utilisateur', detailLong: 'Application métier, espace utilisateur.', prix: 50000 },
  { id: 'complexe', nom: 'Complexe', detail: 'Dashboard analytique, parcours multiples', detailLong: 'Dashboard analytique, parcours multiples, logique avancée.', prix: 90000 },
]

export const BUDGETS = [
  { id: '<300', libelle: 'Moins de 300 000 FCFA', min: 0, max: 300000 },
  { id: '300-700', libelle: '300 000 – 700 000 FCFA', min: 300000, max: 700000 },
  { id: '700-1000', libelle: '700 000 – 1 000 000 FCFA', min: 700000, max: 1000000 },
  { id: '>1000', libelle: 'Plus de 1 000 000 FCFA', min: 1000000, max: Infinity },
]

export const DELAIS = [
  { id: 'urgent', libelle: 'Urgent' },
  { id: '1-mois', libelle: '1 mois' },
  { id: '2-3-mois', libelle: '2 à 3 mois' },
  { id: 'flexible', libelle: 'Flexible' },
]

// Ajouts fixes quand l'élément n'existe pas encore (« à concevoir par l'agence »).
export const AJOUTS = { logo: 100000, charte: 150000, designSystem: 200000 }
export const SUPPLEMENT_URGENT = 0.2

export const ETAT_INITIAL = {
  prestation: 'creation',
  volume: '6-15',
  complexite: 'intermediaire',
  logo: true,
  charte: false,
  designSystem: false,
  budget: '700-1000',
  delai: '2-3-mois',
  besoin: '',
  lien: '',
  fichier: '',
  contact: { prenom: '', canal: 'whatsapp', numero: '', email: '' },
}

const trouve = (liste, id) => liste.find((x) => x.id === id) || liste[0]

// etape : 1 à 4 — la fourchette ne tient compte que de ce qui a déjà été renseigné.
export function estimer(e, etape = 4) {
  const prestation = trouve(PRESTATIONS, e.prestation)
  const volume = trouve(VOLUMES, e.volume)
  const complexite = trouve(COMPLEXITES, e.complexite)
  const budget = trouve(BUDGETS, e.budget)
  const delai = trouve(DELAIS, e.delai)
  const dsSeul = prestation.id === 'design-system'

  const base = Math.round(volume.ecrans * complexite.prix * prestation.coef)
  const marge = Math.round(base * MARGE)
  const lignes = []
  let ajouts = 0
  if (etape >= 2) {
    if (e.logo) lignes.push({ cle: 'logo', libelle: 'Logo', valeur: 'Fourni', ajout: 0 })
    else { lignes.push({ cle: 'logo', libelle: 'Logo à créer', valeur: `+ ${fcfa(AJOUTS.logo)}`, ajout: AJOUTS.logo }); ajouts += AJOUTS.logo }
    if (!e.charte) { lignes.push({ cle: 'charte', libelle: 'Charte graphique à créer', valeur: `+ ${fcfa(AJOUTS.charte)}`, ajout: AJOUTS.charte }); ajouts += AJOUTS.charte }
    if (!e.designSystem && !dsSeul) { lignes.push({ cle: 'ds', libelle: 'Design system à créer', valeur: `+ ${fcfa(AJOUTS.designSystem)}`, ajout: AJOUTS.designSystem }); ajouts += AJOUTS.designSystem }
  }
  let urgent = 0
  if (etape >= 3) {
    if (delai.id === 'urgent') {
      urgent = Math.round((base + ajouts) * SUPPLEMENT_URGENT)
      lignes.push({ cle: 'delai', libelle: 'Délai urgent', valeur: `+ ${fcfa(urgent)}`, ajout: urgent })
    } else {
      lignes.push({ cle: 'delai', libelle: `Délai · ${delai.libelle.toLowerCase()}`, valeur: 'Inclus', ajout: 0 })
    }
  }
  const bas = base - marge + ajouts + urgent
  const haut = base + marge + ajouts + urgent

  let verdict = null
  if (etape >= 3) {
    if (budget.max < bas) verdict = { type: 'sous', texte: 'Votre budget est en dessous de notre estimation. Nous pourrons ajuster le périmètre avec vous.' }
    else if (budget.min > haut) verdict = { type: 'large', texte: 'Votre budget dépasse notre estimation. Vous gardez de la marge.' }
    else verdict = { type: 'ok', texte: 'Votre budget et notre estimation se rejoignent.' }
  }
  return { prestation, volume, complexite, budget, delai, base, marge, lignes, ajouts, bas, haut, texte: fourchette(bas, haut), verdict, dsSeul }
}
