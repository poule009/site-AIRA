// Ce que l'administration affiche, calculé à partir des vrais dossiers : qui doit agir, les paiements, les statistiques.
import * as R from './regles.js'
import { acompteRegle, soldeRegle } from '../monespace/etapes.js'

export const FINIS = ['livre', 'a_envoye', 'declinee', 'classe', 'a_refuse']
const LIVRES = ['livre', 'a_envoye', 'a_question']
export const qui = (d) => (FINIS.includes(d.statut) ? 'fini' : R.S[d.statut][3] ? 'moi' : 'client')
export const estLivre = (d) => LIVRES.includes(d.statut)
export const estAudit = (d) => d.statut.startsWith('a_')

export function puce(d) {
  const q = qui(d)
  if (q === 'moi') return ['moi', 'À vous']
  if (q === 'client') return ['client', 'Chez le client']
  return estLivre(d) ? ['livre', 'Livré'] : ['off', 'Sans suite']
}

// Les cinq étapes que voient l'administrateur et le client.
export const ETAPES_PROJET = ['Demande', 'Devis', 'Maquettes', 'Solde', 'Fichiers']
export const ETAPES_AUDIT = ['Demande', 'Acompte', 'Audit', 'Solde', 'Rapport']
export function etapeDe(d) {
  const p = R.S[d.statut][4]
  if (estAudit(d)) return [0, 1, 1, 2, 3, 4, 5][p] ?? 0
  return [0, 1, 1, 2, 2, 3, 4, 5][p] ?? 0
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
export const nomMois = (i) => MOIS[((i % 12) + 12) % 12]
export const cleMois = (date) => { const t = new Date(date); return t.getFullYear() * 12 + t.getMonth() }

// Un paiement noté à la main laisse « Reçu : 175 000 FCFA par Wave. » dans l'historique.
function recus(echanges) {
  return echanges.filter((e) => e.auteur === 'aira' && /^Reçu : /.test(e.texte)).sort((a, b) => a.id - b.id)
    .map((e) => ({ date: e.cree, moyen: (e.texte.match(/ par (.+?)\.?$/) || [])[1] || 'À la main' }))
}

export function paiementsDe(dossiers, echanges) {
  const parDossier = new Map()
  for (const e of echanges) { if (!parDossier.has(e.dossier_id)) parDossier.set(e.dossier_id, []); parDossier.get(e.dossier_id).push(e) }
  const liste = []
  for (const d of dossiers) {
    if (!d.total) continue
    const mains = recus(parDossier.get(d.id) || [])
    const acompte = Math.round(d.total / 2)
    if (acompteRegle(d)) {
      const main = d.acompte_paye_le ? null : mains.shift()
      liste.push({ d, type: 'Acompte', montant: acompte, date: d.acompte_paye_le || main?.date || d.maj || d.cree, moyen: d.acompte_paye_le ? 'En ligne (FedaPay)' : main?.moyen || 'À la main' })
    }
    if (soldeRegle(d)) {
      const main = d.solde_paye_le ? null : mains.shift()
      liste.push({ d, type: 'Solde', montant: d.total - acompte, date: d.solde_paye_le || main?.date || d.maj || d.cree, moyen: d.solde_paye_le ? 'En ligne (FedaPay)' : main?.moyen || 'À la main' })
    }
  }
  return liste.sort((a, b) => new Date(b.date) - new Date(a.date))
}

const moyenne = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0)
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)

export function statistiques(dossiers, echanges, mois) {
  const fin = cleMois(Date.now()), debut = fin - mois + 1
  const dedans = dossiers.filter((d) => cleMois(d.cree) >= debut)
  const pays = paiementsDe(dossiers, echanges)
  const parMois = Array.from({ length: mois }, (_, k) => {
    const c = debut + k
    return { c, nom: nomMois(c), total: pays.filter((p) => cleMois(p.date) === c).reduce((s, p) => s + p.montant, 0) }
  })
  const envoyes = dedans.filter((d) => d.version > 0 || ['a_devis', 'a_acompte'].includes(d.statut) || acompteRegle(d) || d.statut === 'acompte')
  const acceptes = dedans.filter((d) => d.statut === 'acompte' || d.statut === 'a_acompte' || acompteRegle(d))
  const livres = dedans.filter(estLivre)
  // délai de réponse : de la demande au premier message d'AIRA
  const premier = new Map()
  for (const e of [...echanges].sort((a, b) => a.id - b.id)) if (e.auteur === 'aira' && !premier.has(e.dossier_id)) premier.set(e.dossier_id, e.cree)
  const reponses = dedans.filter((d) => premier.has(d.id)).map((d) => (new Date(premier.get(d.id)) - new Date(d.cree)) / 3600000).filter((h) => h >= 0)
  const livraisons = livres.map((d) => (new Date(d.solde_paye_le || d.maj || d.cree) - new Date(d.cree)) / 86400000).filter((j) => j >= 0)
  const cats = {}
  for (const d of dedans) { const c = estAudit(d) ? 'Audit UX express' : d.prestation || 'Projet'; cats[c] = (cats[c] || 0) + 1 }
  return {
    debut, parMois,
    encaisse: parMois.reduce((s, m) => s + m.total, 0),
    aEncaisser: dossiers.reduce((s, d) => s + R.aEncaisser(d), 0),
    demandes: dedans.length, envoyes: envoyes.length, acceptes: acceptes.length, livres: livres.length,
    taux: pct(acceptes.length, envoyes.length),
    panier: moyenne(acceptes.map((d) => d.total).filter(Boolean)),
    reponse: reponses.length ? moyenne(reponses) : null,
    livraison: livraisons.length ? moyenne(livraisons) : null,
    cats: Object.entries(cats).sort((a, b) => b[1] - a[1]),
    pct,
  }
}

export const joursDepuis = (date) => Math.floor((Date.now() - new Date(date)) / 86400000)

export function aSurveiller(dossiers) {
  const L = []
  for (const d of dossiers) {
    if (d.statut === 'envoye' && d.envoye_le && joursDepuis(d.envoye_le) >= 4) L.push({ d, titre: `Le devis de ${R.nomDe(d)} expire dans ${Math.max(0, 7 - joursDepuis(d.envoye_le))} jour${7 - joursDepuis(d.envoye_le) > 1 ? 's' : ''}`, sous: `${R.fmt(d.total)} FCFA · envoyé il y a ${joursDepuis(d.envoye_le)} jours`, relancer: true })
    if (d.statut === 'nouveau' && R.delaiRestant(d) === 'en retard') L.push({ d, titre: `Demande de ${R.nomDe(d)} : réponse en retard`, sous: 'Votre site promet une réponse sous 24 h' })
  }
  return L
}

export const numeroWa = (t) => { const n = String(t || '').replace(/\D/g, ''); return n.length === 9 ? `221${n}` : n }
export const lienEspace = (d) => `${window.location.origin}${import.meta.env.BASE_URL}mon-espace?d=${d.id}`
export function lienMessage(d, texte) {
  const corps = `${texte}\n${lienEspace(d)}`
  if (d.telephone && numeroWa(d.telephone).length >= 8) return { par: 'WhatsApp', href: `https://wa.me/${numeroWa(d.telephone)}?text=${encodeURIComponent(corps)}` }
  return { par: 'e-mail', href: `mailto:${d.email}?subject=${encodeURIComponent('Votre projet AIRA')}&body=${encodeURIComponent(corps)}` }
}
