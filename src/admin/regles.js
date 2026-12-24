// Toute la logique d'un dossier côté AIRA : les étapes, et ce qu'on peut faire à chacune.
export const fmt = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')

/* étape : [section, nom affiché, couleur, à qui de jouer, position dans la frise] */
export const S = {
  nouveau: ['demandes', 'À répondre', 'pink', 1, 0],
  question: ['demandes', 'À répondre', 'pink', 1, 0],
  declinee: ['demandes', 'Déclinée', 'beige', 0, 0],
  envoye: ['devis', 'En attente', 'beige', 0, 1],
  modif: ['devis', 'À modifier', 'pink', 1, 1],
  refuse: ['devis', 'Refusé', 'red', 1, 1],
  expire: ['devis', 'Expiré', 'beige', 1, 1],
  classe: ['devis', 'Classé', 'beige', 0, 1],
  acompte: ['devis', 'Acompte attendu', 'green', 0, 2],
  demarrage: ['projets', 'Maquettes à faire', 'pink', 1, 3],
  maquettes: ['projets', 'Maquettes à faire', 'pink', 1, 3],
  chez: ['projets', 'Chez le client', 'beige', 0, 4],
  retours: ['projets', 'Retours à traiter', 'pink', 1, 4],
  valide: ['projets', 'Solde attendu', 'beige', 0, 5],
  solde: ['projets', 'Solde attendu', 'beige', 0, 5],
  livraison: ['projets', 'À livrer', 'pink', 1, 6],
  livre: ['projets', 'Livré', 'green', 0, 7],
  a_nouveau: ['audits', 'Nouveau', 'pink', 1, 0],
  a_devis: ['audits', 'Devis envoyé', 'beige', 0, 1],
  a_refuse: ['audits', 'Refusé', 'red', 0, 1],
  a_acompte: ['audits', 'Acompte attendu', 'beige', 0, 2],
  a_cours: ['audits', 'Audit à faire', 'pink', 1, 3],
  a_solde: ['audits', 'Solde attendu', 'beige', 0, 4],
  a_rapport: ['audits', 'Rapport remis', 'green', 0, 6],
  a_envoye: ['audits', 'Rapport remis', 'green', 0, 6],
  a_question: ['audits', 'Rapport remis', 'green', 0, 6],
}
export const TARIFS = [['simple', 'Écran simple'], ['standard', 'Écran standard'], ['complexe', 'Écran complexe'], ['terrain', 'Recherche terrain, par jour'], ['audit', 'Audit UX express'], ['tests', 'Test avec 5 utilisateurs'], ['site', 'Maquettes de site, à partir de']]
const NIVEAUX = ['simple', 'standard', 'complexe']
export const NOMS_NIVEAUX = ['Simple', 'Standard', 'Complexe']
export const A_CREER = [['logo', 'Logo à créer', 100000], ['charte', 'Charte graphique à créer', 150000], ['design system', 'Design system à créer', 200000]]

export const prenomDe = (d) => (d.prenom || '').split(' ')[0]
export const nomDe = (d) => d.prenom || d.email

export function quand(date) {
  if (!date) return ''
  const t = new Date(date), min = Math.round((Date.now() - t) / 60000)
  if (min < 2) return 'à l’instant'
  if (min < 60) return `il y a ${min} min`
  if (min < 1440) return `il y a ${Math.round(min / 60)} h`
  return t.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}
export function delaiRestant(d) {
  if (d.statut !== 'nouveau') return ''
  const h = Math.ceil(24 - (Date.now() - new Date(d.cree)) / 3600000)
  return h > 0 ? `reste ${h} h` : 'en retard'
}
export const expire = (d) => d.statut === 'envoye' && d.envoye_le && Date.now() - new Date(d.envoye_le) > 7 * 86400000

export const aEncaisser = (d) => {
  if (d.statut === 'acompte' || d.statut === 'a_acompte') return d.total
  return ['demarrage', 'maquettes', 'chez', 'retours', 'valide', 'solde', 'a_cours', 'a_solde'].includes(d.statut) ? d.total / 2 : 0
}

// Lignes proposées quand on prépare un premier devis : autant d'écrans que la demande en annonce.
export function lignesDeDepart(d, demande) {
  if (d.lignes?.length) return { lignes: d.lignes.map((l) => ({ ...l })), terrain: d.terrain, tests: d.tests }
  const j = demande?.donnees || {}
  const nombre = { '1 à 5': 3, '6 à 15': 10, '16 à 30': 23, 'Plus de 30': 35 }[j.volume] || 0
  const lv = { Simple: 0, Intermédiaire: 1, Complexe: 2 }[j.complexite] ?? 1
  const lignes = Array.from({ length: nombre }, (_, i) => ({ n: `Écran ${i + 1}`, lv }))
  for (const [mot, n, prix] of A_CREER) if ((j.existant || '').includes(mot)) lignes.push({ n, prix })
  return { lignes, terrain: false, tests: Boolean(j.tests) }
}
export const prixLigne = (l, tarifs) => l.prix ?? tarifs[NIVEAUX[l.lv]]
export const totalDevis = (br, t) => br.lignes.reduce((s, l) => s + prixLigne(l, t), 0) + (br.terrain ? t.terrain : 0) + (br.tests ? t.tests : 0)
export const bornes = (texte) => (texte || '').split('–').map((x) => Number(x.replace(/\D/g, ''))).filter(Boolean)

export const enLien = (u) => (/^https?:\/\//i.test(u) ? u.trim() : `https://${u.trim()}`)

// Le message de relance, envoyé par WhatsApp (ou e-mail), jamais dans l'espace.
export function relanceDe(d) {
  const salut = prenomDe(d) ? `Bonjour ${prenomDe(d)}` : 'Bonjour', reste = fmt(d.total - Math.round(d.total / 2))
  const t = {
    envoye: `avez-vous pu regarder votre devis de ${fmt(d.total)} FCFA ? Je reste disponible si vous avez une question.`,
    a_devis: `avez-vous pu regarder le devis de votre audit (${fmt(d.total)} FCFA) ?`,
    acompte: `votre projet démarre dès l’acompte de ${fmt(d.total / 2)} FCFA.`,
    a_acompte: 'votre audit commence dès l’acompte.',
    chez: 'avez-vous pu regarder vos maquettes ? Vos commentaires me permettront d’avancer.',
    valide: `vos maquettes sont validées. Il reste le solde de ${reste} FCFA pour recevoir vos fichiers.`,
    solde: `vos maquettes sont validées. Il reste le solde de ${reste} FCFA pour recevoir vos fichiers.`,
    a_solde: `votre rapport est prêt. Il reste le solde de ${reste} FCFA pour l’ouvrir.`,
  }[d.statut] || 'je reviens vers vous pour votre projet.'
  return `${salut}, ${t}`
}

/* outils : { modale(cfg), faire(patch, texte, genre, message), editer(), etude(), ecrire(texte), relancer() }
   Les mêmes actions que la page de test validée. */
export function actionsDe(d, tarifs, o) {
  // téléphone et ordinateur demandés ensemble : deux audits
  const prixAudit = d.deux ? tarifs.audit * 2 : tarifs.audit
  const moitie = fmt(d.total / 2), reste = fmt(d.total - Math.round(d.total / 2)), pr = prenomDe(d)
  const salut = pr ? `Bonjour ${pr}` : 'Bonjour'
  const A = (label, run, genre, off) => ({ label, run, off: !!off, genre: genre || 'plein' })
  const M = (titre, texte, ok, champs, fait) => () => o.modale({ kicker: nomDe(d), titre, texte, ok, champs, fait })
  const relancer = A(`Relancer ${pr || 'le client'}`, o.relancer)
  const question = A('Poser une question avant', () => o.ecrire(`${salut}, merci pour votre demande. Avant de préparer votre devis : `), 'lien')
  const refuser = (suite) => A('Refuser la demande', M('Refuser la demande', `${nomDe(d)} recevra votre message. Restez courtois : il reviendra peut-être.`, 'Refuser la demande', [['La raison, en une phrase', 'Bonjour, merci pour votre demande. Nous ne pouvons malheureusement pas la prendre en charge.', 3]], (v) => o.faire({ statut: suite }, v[0], 'message', 'Demande refusée.')), 'lien')
  const paiement = (montant, patch) => A('Paiement reçu hors du site ?', M('Paiement reçu hors du site', `Par exemple, ${nomDe(d)} vous a payé par Wave en direct ou en espèces. Le dossier avance comme pour un paiement en ligne.`, 'Enregistrer le paiement', [['Montant reçu (FCFA)', montant, 1], ['Moyen de paiement', 'Wave', 1]], (v) => o.faire(patch, `Reçu : ${v[0]} FCFA par ${v[1]}.`, 'etape', 'Paiement enregistré.')), 'lien')
  const lien = (titre, texte, ok, label, valeur, mot, patch, fait) => M(titre, texte, ok, [[label, valeur, 1], ['Mot au client', mot, 3]], (v) => o.faire(patch(enLien(v[0])), v[1], 'message', fait))
  const maintenant = () => new Date().toISOString()
  const attente = 'Rien à faire : le lien lui a été envoyé.'
  const f = { texte: '', gros: '', note: '', actions: [] }
  switch (d.statut) {
    case 'nouveau': case 'question': case 'modif':
      f.texte = 'Répondez sous 24 h.'; f.gros = d.fourchette || ''; f.note = 'FCFA, fourchette vue par le client'
      f.actions = [A('Préparer le devis', o.editer), question, refuser('declinee')]
      break
    case 'envoye': {
      const jours = d.envoye_le ? 7 - Math.floor((Date.now() - new Date(d.envoye_le)) / 86400000) : 7
      f.texte = `${attente} ${jours > 0 ? `Le devis expire dans ${jours} jour${jours > 1 ? 's' : ''}.` : 'Le devis a expiré.'}`
      f.actions = [relancer, paiement(moitie, { statut: 'maquettes', acompte_paye_le: maintenant() })]
      break
    }
    case 'acompte':
      f.texte = 'Devis accepté. Le projet démarre dès l’acompte.'; f.gros = `${moitie} FCFA`
      f.actions = [relancer, paiement(moitie, { statut: 'maquettes', acompte_paye_le: maintenant() })]
      break
    case 'demarrage': case 'maquettes':
      f.texte = `Acompte reçu : ${moitie} FCFA.`
      f.actions = [A('Envoyer les maquettes', lien('Envoyer les maquettes', `${nomDe(d)} les verra dans son espace, écran par écran.`, 'Envoyer les maquettes', 'Lien Figma', '', `${salut}, vos maquettes sont prêtes. Dites-moi ce que vous en pensez.`, (u) => ({ statut: 'chez', lien_maquettes: u, commentaires: [] }), 'Maquettes envoyées.'))]
      break
    case 'chez':
      f.texte = attente; f.actions = [relancer]
      break
    case 'retours': {
      const n = d.commentaires.length
      f.texte = `${n} commentaire${n > 1 ? 's' : ''} à traiter.`
      f.actions = [A('Envoyer la nouvelle version', lien('Envoyer la nouvelle version', 'Ses commentaires sont marqués comme traités.', 'Envoyer la nouvelle version', 'Lien Figma', d.lien_maquettes || '', `${salut}, la nouvelle version de vos maquettes est prête.`, (u) => ({ statut: 'chez', lien_maquettes: u, commentaires: [] }), 'Nouvelle version envoyée.'))]
      break
    }
    case 'valide': case 'solde':
      f.texte = attente; f.gros = `${reste} FCFA`
      f.actions = [relancer, paiement(reste, { statut: 'livraison', solde_paye_le: maintenant() })]
      break
    case 'livraison':
      f.texte = 'Tout est payé et les maquettes sont validées.'
      f.actions = [A('Livrer les fichiers', lien('Livrer les fichiers', `${nomDe(d)} les trouvera dans son espace.`, 'Livrer', 'Lien des fichiers', '', `${salut}, vos fichiers sont prêts.`, (u) => ({ statut: 'livre', lien_fichiers: u }), 'Fichiers livrés.'))]
      break
    case 'livre':
      f.texte = 'Payé et livré.'
      f.actions = [A('Publier une étude de cas', () => o.etude(nomDe(d), d.quoi))]
      break
    case 'a_nouveau':
      f.texte = 'Envoyez le devis de l’audit.'; f.gros = `${fmt(prixAudit)} FCFA`
      f.actions = [A('Envoyer le devis', M('Envoyer le devis d’audit', `Acompte : ${fmt(prixAudit / 2)} FCFA, le solde avant le rapport.`, 'Envoyer', [['Mot au client', `${salut}, voici le devis de votre audit.`, 3]], (v) => o.faire({ statut: 'a_devis', total: prixAudit, version: d.version + 1, envoye_le: maintenant() }, v[0], 'message', 'Devis envoyé.'))), question, refuser('a_refuse')]
      break
    case 'a_devis': case 'a_acompte':
      f.texte = attente; f.gros = `${fmt(d.total)} FCFA`
      f.actions = [relancer, paiement(moitie, { statut: 'a_cours', acompte_paye_le: maintenant() })]
      break
    case 'a_cours':
      f.texte = `Acompte reçu : ${moitie} FCFA.`
      f.actions = [A('Envoyer le rapport', lien('Envoyer le rapport', `${nomDe(d)} le voit tout de suite, et l’ouvre après le solde.`, 'Envoyer le rapport', 'Lien du rapport', '', `${salut}, votre rapport d’audit est prêt. Il reste le solde de ${reste} FCFA pour l’ouvrir.`, (u) => ({ statut: 'a_solde', lien_rapport: u }), 'Rapport envoyé.'))]
      break
    case 'a_solde':
      f.texte = attente; f.gros = `${reste} FCFA`
      f.actions = [relancer, paiement(reste, { statut: 'a_envoye', solde_paye_le: maintenant() })]
      break
    default:
      f.texte = 'Rien à faire.'
  }
  return f
}
