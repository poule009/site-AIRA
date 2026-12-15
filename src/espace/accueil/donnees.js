import { lire } from '../../stockage.js'

// Un seul vocabulaire pour les deux versions : la mémoire garde l'état sous l'un ou l'autre nom.
const ALIAS = { devis: 'devis', acompte: 'acompte', maquettes: 'maquettes', bento: 'maquettes', prototype: 'prototype', proto: 'prototype', solde: 'solde', termine: 'termine', fini: 'termine', refuse: 'refuse', refus: 'refuse', nouveau: 'nouveau', vide: 'nouveau' }
export const etatCanon = (v) => ALIAS[v] || 'devis'
export const etatMemorise = () => etatCanon(lire('etat', 'devis'))

export const LIBELLES_ETAPES = ['Demande', 'Devis', 'Acompte', 'Maquettes', 'Livraison']

export const ETATS = {
  devis: { titre: 'Devis prêt', etape: 3, suite: 'Étape 3 sur 5 · Ensuite : vos maquettes', message: 'Maquettes d’application · rien ne démarre sans votre accord.', cta: 'Voir mon devis' },
  acompte: { titre: 'Acompte à payer', etape: 3, suite: 'Étape 3 sur 5 · Ensuite : vos maquettes', message: 'Le rapport démarre dès que la première moitié est payée.', cta: 'Payer l’acompte' },
  maquettes: { titre: 'Maquettes en cours', etape: 4, suite: 'Étape 4 sur 5 · Ensuite : la livraison', message: 'Nous attendons vos remarques sur les maquettes mobiles, jeudi.', cta: 'Donner mon retour', second: 'Revoir les maquettes' },
  prototype: { titre: 'Prototype prêt', etape: 4, suite: 'Étape 4 sur 5 · Ensuite : la livraison', message: 'Maquettes de site · un tour de retours est compris.', cta: 'Essayer le prototype', second: 'Revoir les maquettes' },
  solde: { titre: 'Solde à payer', etape: 4, suite: 'Étape 4 sur 5 · Ensuite : la livraison', message: 'Le rapport complet s’ouvre après le solde.', cta: 'Régler le solde', second: 'Revoir les maquettes' },
  termine: { titre: 'Projet terminé', etape: 5, suite: 'Étape 5 sur 5 · Livré', message: 'Merci pour votre confiance. Tous vos fichiers sont à consulter.', cta: 'Voir mes documents', second: 'Revoir les maquettes' },
  refuse: { titre: 'Devis refusé', etape: 0, suite: '', message: 'Rien ne démarre. Vous pouvez demander un nouveau devis.', cta: 'Demander un devis' },
  nouveau: { titre: 'Votre projet commence ici.', etape: 0, suite: '', message: 'Dites-nous ce qui bloque. Nous vous répondons avec un devis.', cta: 'Démarrer mon projet' },
}

const DEMANDE = { titre: 'Demande reçue', sous: '1 décembre', etat: 'fait' }
const DEVIS_OK = { titre: 'Devis accepté', sous: '3 décembre', etat: 'fait', lien: 'devis' }
const ACOMPTE_OK = { titre: 'Acompte reçu', sous: 'Reçu disponible en PDF', etat: 'fait', lien: 'recu' }
const LIVRAISON = { titre: 'Livraison', sous: 'À venir', etat: 'avenir' }
// Du plus récent au plus ancien.
export function chronologie(e) {
  switch (e) {
    case 'nouveau': return []
    case 'devis': return [{ titre: 'Acompte', sous: 'À venir', etat: 'avenir' }, { titre: 'Devis prêt', sous: 'À répondre', etat: 'cours', lien: 'devis' }, DEMANDE]
    case 'refuse': return [{ titre: 'Devis refusé', sous: 'Rien ne démarre', etat: 'cours', lien: 'devis' }, DEMANDE]
    case 'acompte': return [{ titre: 'Maquettes', sous: 'À venir', etat: 'avenir' }, { titre: 'Acompte à payer', sous: 'Pour démarrer les maquettes', etat: 'cours', lien: 'acompte' }, DEVIS_OK, DEMANDE]
    case 'maquettes': return [LIVRAISON, { titre: 'Maquettes mobiles envoyées', sous: 'Hier, 16 h 20', etat: 'cours', lien: 'proto' }, ACOMPTE_OK, DEVIS_OK, DEMANDE]
    case 'prototype': return [LIVRAISON, { titre: 'Prototype prêt', sous: 'À essayer', etat: 'cours', lien: 'proto' }, ACOMPTE_OK, DEVIS_OK, DEMANDE]
    case 'solde': return [LIVRAISON, { titre: 'Solde à payer', sous: 'Pour ouvrir le rapport complet', etat: 'cours', lien: 'solde' }, { titre: 'Maquettes validées', sous: 'Maquettes mobiles', etat: 'fait', lien: 'proto' }, ACOMPTE_OK, DEVIS_OK, DEMANDE]
    default: return [{ titre: 'Projet livré', sous: 'Tous vos fichiers sont à consulter', etat: 'cours', lien: 'docs' }, { titre: 'Solde réglé', sous: 'Reçu disponible en PDF', etat: 'fait', lien: 'recu-solde' }, { titre: 'Maquettes validées', sous: 'Maquettes mobiles', etat: 'fait', lien: 'proto' }, ACOMPTE_OK, DEVIS_OK, DEMANDE]
  }
}

// ton : ok (vert), rose (à faire), gris (en attente)
export function paiements(e) {
  const att = (t) => ({ t, ton: 'gris' })
  const L = {
    devis: [['Devis', { t: 'À répondre', ton: 'rose' }], ['Acompte', att('Après acceptation')], ['Solde', att('Après validation')]],
    acompte: [['Devis', { t: 'Accepté', ton: 'ok' }], ['Acompte', { t: 'À payer', ton: 'rose' }], ['Solde', att('Après validation')]],
    maquettes: [['Devis', { t: 'Accepté', ton: 'ok' }], ['Acompte', { t: 'Reçu', ton: 'ok' }], ['Solde', att('Après validation')]],
    solde: [['Devis', { t: 'Accepté', ton: 'ok' }], ['Acompte', { t: 'Reçu', ton: 'ok' }], ['Solde', { t: 'À payer', ton: 'rose' }]],
    termine: [['Devis', { t: 'Accepté', ton: 'ok' }], ['Acompte', { t: 'Reçu', ton: 'ok' }], ['Solde', { t: 'Réglé', ton: 'ok' }]],
    refuse: [['Devis', { t: 'Refusé', ton: 'gris' }]],
    nouveau: [],
  }
  L.prototype = L.maquettes
  return (L[e] || []).map(([l, s]) => ({ l, ...s }))
}

export function documents(e) {
  const D = {
    devis: [{ titre: 'Devis', type: 'PDF', cle: 'devis' }],
    refuse: [{ titre: 'Devis', type: 'PDF', cle: 'devis' }],
    acompte: [{ titre: 'Devis accepté', type: 'PDF', cle: 'devis' }],
    maquettes: [{ titre: 'Devis accepté', type: 'PDF', cle: 'devis' }, { titre: 'Reçu de l’acompte', type: 'PDF', cle: 'recu' }, { titre: 'Maquettes mobiles', type: 'PROTOTYPE', cle: 'proto' }],
    termine: [{ titre: 'Devis accepté', type: 'PDF', cle: 'devis' }, { titre: 'Reçu de l’acompte', type: 'PDF', cle: 'recu' }, { titre: 'Reçu du solde', type: 'PDF', cle: 'recu-solde' }, { titre: 'Maquettes mobiles', type: 'PROTOTYPE', cle: 'proto' }],
    nouveau: [],
  }
  D.prototype = D.maquettes
  D.solde = D.maquettes
  return D[e] || []
}
export const PDF = { devis: `${import.meta.env.BASE_URL}pdf/devis-application.pdf`, recu: `${import.meta.env.BASE_URL}pdf/recu-acompte.pdf`, 'recu-solde': `${import.meta.env.BASE_URL}pdf/recu-solde.pdf` }

export const MONTANT = '265 000'
export const AVEC_DEVIS = (e) => e !== 'nouveau'

const LIBELLE_DEMANDE = {
  'message-equipe': 'Votre message',
  'retouche-prototype': 'Vos retouches sur le prototype',
  'questions-rapport': 'Vos questions sur le rapport',
  'decision-question': 'Votre question',
  'modification-devis': 'Votre demande de modification',
  'maquettes-validees': 'Maquettes validées',
}
const dateCourte = (iso) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const h = `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`
  return d.toDateString() === new Date().toDateString() ? `Aujourd’hui, ${h}` : `${d.getDate()}/${d.getMonth() + 1}, ${h}`
}
// Ce que le client a envoyé depuis le site, du plus récent au plus ancien.
export function messagesClient() {
  return lire('demandes', [])
    .filter((d) => LIBELLE_DEMANDE[d.type])
    .map((d) => ({
      de: 'Vous',
      titre: LIBELLE_DEMANDE[d.type],
      texte: d.type === 'retouche-prototype' ? `${(d.retouches || []).length || 1} retouche${(d.retouches || []).length > 1 ? 's' : ''} envoyée${(d.retouches || []).length > 1 ? 's' : ''}` : d.type === 'maquettes-validees' ? 'Vous avez validé les maquettes.' : d.texte || d.raison || '',
      quand: dateCourte(d.recue),
    }))
    .reverse()
}

export function coordonnees() {
  const tel = String(lire('champ.devis.tel', '') || lire('connexion.contact', '') || '').trim()
  const mail = String(lire('champ.devis.email', '') || '').trim()
  if (tel && !tel.includes('@')) return { canal: 'WhatsApp', valeur: tel }
  if (mail) return { canal: 'E-mail', valeur: mail }
  if (tel.includes('@')) return { canal: 'E-mail', valeur: tel }
  return { canal: 'WhatsApp', valeur: '' }
}
