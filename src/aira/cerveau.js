// Ce qu'Aira sait dire. Les montants viennent toujours des dossiers, jamais de l'IA.
// Les questions libres partent au relais Cloudflare (portfolio/relais/worker.js) ; s'il est absent, Aira le dit.
import * as E from '../monespace/etapes.js'
import * as R from '../admin/regles.js'
import * as V from '../admin/vue.js'

const RELAIS = import.meta.env.VITE_AIRA_RELAIS ?? 'https://aira.elhadjimalickaidara69.workers.dev'

export const simple = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

async function ia(role, contexte, fil, question) {
  if (!RELAIS) return null
  const arret = new AbortController()
  const minuteur = setTimeout(() => arret.abort(), 15000)
  try {
    const avant = fil.map((m) => ({ role: m.de === 'moi' ? 'user' : 'assistant', content: m.t }))
    const r = await fetch(RELAIS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aira: role, contexte, messages: [...avant, { role: 'user', content: question }] }),
      signal: arret.signal,
    })
    const j = await r.json()
    // sans la marque « site », c'est l'ancien relais du portfolio : sa réponse ne convient pas ici
    return r.ok && j.aira === 'site' && j.texte ? j.texte : null
  } catch {
    return null
  } finally {
    clearTimeout(minuteur)
  }
}

/* ---------- côté client ---------- */
const titreDe = (d) => (E.estAudit(d) ? 'Audit de votre site' : (d.quoi || d.prestation || 'Votre projet').split(' · ')[0])
const CLOS = ['refuse', 'a_refuse', 'expire', 'declinee', 'classe']

export function accueilClient(d) {
  if (!d) return { t: 'Bonjour. Une question sur AIRA ?' }
  const prenom = (d.prenom || '').split(' ')[0]
  const c = E.pourLeClient(d)
  const etat = ['envoye', 'a_devis'].includes(d.statut) ? `Votre devis est prêt : ${E.F(d.total)}.` : c.titre.replace(/^À vous : v/, 'V')
  return { t: `Bonjour${prenom ? ` ${prenom}` : ''}. ${etat} Une question ?`, page: c.page }
}

function argent(d) {
  if (!d || !d.total) return { t: 'Le prix arrive avec votre devis.' }
  if (CLOS.includes(d.statut)) return { t: E.pourLeClient(d).titre }
  const paye = E.paye(d)
  if (paye >= d.total) return { t: 'Tout est payé. Merci.' }
  if (paye > 0) return { t: `Vous avez payé ${E.F(paye)}. Il reste ${E.F(d.total - paye)}, à la fin.`, page: E.pourLeClient(d).page }
  return { t: `Non. Vous payez ${E.F(E.acompteDe(d))} pour commencer, et le reste (${E.F(E.soldeDe(d))}) à la fin.`, page: E.pourLeClient(d).page }
}

function delai(d) {
  if (!d) return { t: 'Le délai dépend du projet. Il est précisé avec votre devis.', humain: true }
  if (['nouveau', 'question', 'modif', 'a_nouveau'].includes(d.statut)) return { t: 'Vous recevrez votre devis ici sous 48 h.' }
  if (['demarrage', 'maquettes'].includes(d.statut) && d.livraison) return { t: `Vos écrans seront prêts vers le ${d.livraison}.` }
  if (d.statut === 'livraison') return { t: 'Vos fichiers arrivent sous 24 h.' }
  if (d.statut === 'livre') return { t: 'Vos fichiers sont prêts.' }
  return { t: 'Je n’ai pas de date précise pour cette étape. Une personne peut vous la donner.', humain: true }
}

const HUMAIN = { t: 'Bien sûr. Une vraie personne vous répond sur WhatsApp.', humain: true }

export const PUCES_CLIENT = [
  { q: 'Je dois tout payer maintenant ?', r: argent },
  { q: 'Combien de temps ?', r: delai },
  { q: 'Parler à une personne', r: () => HUMAIN },
]

export async function repondreClient(question, fil, d, dossiers) {
  const s = simple(question)
  if (/tout payer|acompte|combien .*(payer|reste)|reste .*payer/.test(s)) return argent(d)
  const contexte = dossiers.slice(0, 5).map((x) => {
    const c = E.pourLeClient(x)
    return `- ${titreDe(x)}${x === d ? ' (projet affiché)' : ''} : ${c.titre} ${c.texte || ''}${x.total ? ` Total ${E.F(x.total)}, payé ${E.F(E.paye(x))}, reste ${E.F(x.total - E.paye(x))}. Acompte ${E.F(E.acompteDe(x))}.` : ''}${x.livraison ? ` Livraison vers le ${x.livraison}.` : ''}`
  }).join('\n') || 'Aucun projet pour l’instant.'
  const texte = await ia('client', contexte, fil, question)
  return texte ? { t: texte } : { t: 'Je n’ai pas la réponse à celle-là. Une personne peut vous répondre.', humain: true }
}

/* ---------- pages publiques ---------- */
// Les mêmes chiffres que la page Offres : à changer ici aussi si les tarifs changent.
const OFFRES = `AIRA est une agence de design UI/UX à la demande, au Sénégal. Elle dessine des maquettes, elle ne développe pas.
- Maquettes de site : dès 63 750 FCFA, dès 6 jours ouvrés.
- Maquettes d’application : dès 127 500 FCFA, dès 7 jours ouvrés.
- Audit UX express : 200 000 FCFA, rapport en 5 jours ouvrés.
- Design system : dès 200 000 FCFA.
- Par écran : simple 25 000, intermédiaire 50 000, complexe 90 000 FCFA. Délai urgent : + 20 %.
- En option : logo 100 000, charte graphique 150 000, design system 200 000, tests avec 5 utilisateurs 160 000 FCFA, recherche utilisateur 40 000 FCFA par jour.
- On voit d’abord une fourchette (± 15 %). Le prix devient ferme quand la liste des écrans est validée.
- Paiement : la moitié pour commencer, le reste à la fin.
- Un tour de retours compris, nos erreurs corrigées gratuitement. Ensuite 40 000 FCFA par jour.
- Non compris : développement, hébergement, nom de domaine, textes, photos.
- Pour commencer : le bouton « Démarrer mon projet ».`

export const ACCUEIL_PUBLIC = { t: 'Bonjour. Une question sur nos offres ?' }

const prix = () => ({ t: 'Maquettes de site : dès 63 750 FCFA.\nApplication : dès 127 500 FCFA.\nAudit UX express : 200 000 FCFA.\nVous payez la moitié pour commencer.', devis: true })
const duree = () => ({ t: 'Site : dès 6 jours ouvrés.\nApplication : dès 7 jours ouvrés.\nAudit : rapport en 5 jours ouvrés.', devis: true })

export const PUCES_PUBLIC = [
  { q: 'Quels sont vos prix ?', r: prix },
  { q: 'Combien de temps ?', r: duree },
  { q: 'Parler à une personne', r: () => HUMAIN },
]

export async function repondrePublic(question, fil) {
  const texte = await ia('public', OFFRES, fil, question)
  if (texte) return { t: texte }
  const s = simple(question)
  if (/prix|tarif|cout|combien|fcfa|budget/.test(s) && !/temps|jour|delai/.test(s)) return prix()
  if (/temps|delai|jour|quand|duree/.test(s)) return duree()
  return { t: 'Je n’ai pas la réponse à celle-là. Une personne peut vous répondre.', humain: true }
}

/* ---------- côté administration ---------- */
const prenom = (d) => R.prenomDe(d) || 'ce client'
const nom = (d) => d.prenom || 'Client sans nom'
const jours = (d) => (d.envoye_le ? V.joursDepuis(d.envoye_le) : null)
const depuis = (n) => (n === null ? '' : n < 1 ? ' aujourd’hui' : n === 1 ? ' hier' : ` il y a ${n} jours`)

export function impayes(dossiers) {
  const L = []
  for (const d of dossiers) {
    if (['acompte', 'a_acompte'].includes(d.statut)) L.push({ d, t: `acompte de ${E.F(E.acompteDe(d))} attendu` })
    else if (['valide', 'solde', 'a_solde'].includes(d.statut)) L.push({ d, t: `solde de ${E.F(E.soldeDe(d))} attendu` })
    else if (['envoye', 'a_devis'].includes(d.statut)) L.push({ d, t: `devis de ${E.F(d.total)} envoyé${depuis(jours(d))}, acompte de ${E.F(E.acompteDe(d))} non reçu` })
  }
  return L
}

function quiNaPasPaye(dossiers) {
  const L = impayes(dossiers)
  if (!L.length) return { t: 'Personne : aucun paiement en attente.' }
  return {
    t: `${L.length > 1 ? `${L.length} dossiers` : 'Un dossier'} :\n${L.slice(0, 8).map((x) => `• ${nom(x.d)} : ${x.t}`).join('\n')}${L.length > 8 ? `\n• et ${L.length - 8} autres` : ''}`,
    relances: L.slice(0, 8).map((x) => x.d.id),
  }
}

const A_PREPARER = ['nouveau', 'question', 'modif', 'a_nouveau']

function aujourdhui(dossiers) {
  const L = dossiers.filter((d) => V.qui(d) === 'moi').sort((a, b) => new Date(a.cree) - new Date(b.cree))
  const attente = impayes(dossiers).length
  const suite = attente ? `\n${attente > 1 ? `${attente} paiements sont` : 'Un paiement est'} en attente chez les clients.` : ''
  if (!L.length) return { t: `Rien à faire de votre côté.${suite}` }
  return {
    t: `${L.slice(0, 6).map((d) => `• ${R.S[d.statut][1]} : ${nom(d)}${R.delaiRestant(d) ? ` (${R.delaiRestant(d)})` : ''}`).join('\n')}${L.length > 6 ? `\n• et ${L.length - 6} autres` : ''}${suite}`,
    ouvrir: L.slice(0, 3).map((d) => ({ label: `Ouvrir : ${prenom(d)}`, chemin: `dossier/${d.id}` })),
  }
}

function preparerDevis(dossiers) {
  const L = dossiers.filter((d) => A_PREPARER.includes(d.statut))
  if (!L.length) return { t: 'Aucun devis à préparer pour l’instant.' }
  return {
    t: L.length > 1 ? 'Pour qui ?' : `${nom(L[0])} attend son devis.`,
    ouvrir: L.slice(0, 4).map((d) => ({ label: `Devis de ${prenom(d)}`, chemin: d.statut === 'a_nouveau' ? `dossier/${d.id}` : `dossier/${d.id}/devis` })),
  }
}

export const PUCES_ADMIN = [
  { q: 'Quoi faire aujourd’hui ?', r: aujourdhui },
  { q: 'Qui n’a pas payé ?', r: quiNaPasPaye },
  { q: 'Préparer un devis', r: preparerDevis },
]

export async function repondreAdmin(question, fil, dossiers) {
  const s = simple(question)
  if (/pas (encore )?paye|impaye|qui relancer|doit (me )?payer/.test(s)) return quiNaPasPaye(dossiers)
  if (/quoi faire|que faire|a faire aujourd|priorite/.test(s)) return aujourdhui(dossiers)
  if (/prepar\w* (un |le |les )?devis/.test(s)) return preparerDevis(dossiers)
  // ni numéro, ni e-mail : seulement ce qu'il faut pour répondre
  const contexte = dossiers.slice(0, 40).map((d) => `- ${nom(d)} : ${R.S[d.statut][1]}, ${d.quoi || d.prestation || 'projet'}${d.total ? `, total ${E.F(d.total)}, déjà payé ${E.F(E.paye(d))}` : ''}, demande du ${E.jour(d.cree)}`).join('\n') || 'Aucun dossier.'
  const texte = await ia('admin', contexte, fil, question)
  return texte ? { t: texte } : { t: 'Je ne peux pas répondre à cette question pour l’instant. Essayez un des boutons ci-dessous.' }
}
