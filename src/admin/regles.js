// Toute la logique d'un dossier côté AIRA : les étapes, et ce qu'on peut faire à chacune.
export const fmt = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')

/* étape : [section, nom affiché, couleur, à qui de jouer, position dans la frise] */
export const S = {
  nouveau: ['demandes', 'À répondre', 'pink', 1, 0],
  question: ['demandes', 'En attente du client', 'beige', 0, 0],
  declinee: ['demandes', 'Déclinée', 'beige', 0, 0],
  envoye: ['devis', 'En attente', 'beige', 0, 1],
  modif: ['devis', 'À modifier', 'pink', 1, 1],
  refuse: ['devis', 'Refusé', 'red', 1, 1],
  expire: ['devis', 'Expiré', 'beige', 1, 1],
  classe: ['devis', 'Classé', 'beige', 0, 1],
  acompte: ['devis', 'Acompte attendu', 'green', 0, 2],
  demarrage: ['projets', 'À démarrer', 'pink', 1, 3],
  maquettes: ['projets', 'Maquettes en cours', 'pink', 1, 3],
  chez: ['projets', 'Chez le client', 'beige', 0, 4],
  retours: ['projets', 'Retours à traiter', 'pink', 1, 4],
  valide: ['projets', 'Validé, solde à demander', 'green', 1, 5],
  solde: ['projets', 'Solde attendu', 'beige', 0, 5],
  livraison: ['projets', 'À livrer', 'pink', 1, 6],
  livre: ['projets', 'Livré', 'green', 0, 7],
  a_nouveau: ['audits', 'Nouveau', 'pink', 1, 0],
  a_devis: ['audits', 'Devis envoyé', 'beige', 0, 1],
  a_refuse: ['audits', 'Refusé', 'red', 0, 1],
  a_acompte: ['audits', 'Acompte attendu', 'beige', 0, 2],
  a_cours: ['audits', 'Audit à faire', 'pink', 1, 3],
  a_solde: ['audits', 'Solde attendu', 'beige', 0, 4],
  a_rapport: ['audits', 'Rapport à envoyer', 'pink', 1, 5],
  a_envoye: ['audits', 'Rapport remis', 'green', 0, 6],
  a_question: ['audits', 'Question reçue', 'pink', 1, 5],
}
export const FRISE_PROJET = ['Demande', 'Devis', 'Acompte', 'Maquettes', 'Retours', 'Solde', 'Livraison']
export const FRISE_AUDIT = ['Demande', 'Devis', 'Acompte', 'Audit', 'Solde', 'Rapport']
export const SECTIONS = {
  demandes: ['Demandes.', 'Ce qui arrive du tunnel de devis.'],
  devis: ['Devis.', 'Envoyés par AIRA, avec la réponse du client.'],
  projets: ['Projets.', 'De l’acompte à la livraison.'],
  audits: ['Audits UX express.', 'Une offre à part, avec son propre suivi.'],
  clients: ['Clients.', 'Tous ceux qui ont envoyé une demande.'],
  contenu: ['Contenu du site.', 'Vos études de cas. Elles ne s’affichent pas encore dans « Travaux ».'],
}
export const TARIFS = [['simple', 'Écran simple'], ['standard', 'Écran standard'], ['complexe', 'Écran complexe'], ['terrain', 'Recherche terrain, par jour'], ['audit', 'Audit UX express'], ['tests', 'Test avec 5 utilisateurs'], ['site', 'Maquettes de site, à partir de']]
export const NIVEAUX = ['simple', 'standard', 'complexe']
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
  return { lignes, terrain: false, tests: false }
}
export const prixLigne = (l, tarifs) => l.prix ?? tarifs[NIVEAUX[l.lv]]
export const totalDevis = (br, t) => br.lignes.reduce((s, l) => s + prixLigne(l, t), 0) + (br.terrain ? t.terrain : 0) + (br.tests ? t.tests : 0)
export const bornes = (texte) => (texte || '').split('–').map((x) => Number(x.replace(/\D/g, ''))).filter(Boolean)

const dans = (jours) => new Date(Date.now() + jours * 86400000).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
export const enLien = (u) => (/^https?:\/\//i.test(u) ? u.trim() : `https://${u.trim()}`)

/* outils : { modale(cfg), faire(patch, texte, genre, message), editer(), etude() } */
export function actionsDe(d, tarifs, o) {
  // téléphone et ordinateur demandés ensemble : deux audits
  const prixAudit = d.deux ? tarifs.audit * 2 : tarifs.audit
  const moitie = fmt(d.total / 2), moitieAudit = fmt(prixAudit / 2), pr = prenomDe(d)
  const salut = pr ? `Bonjour ${pr}` : 'Bonjour'
  const A = (label, run, genre, off) => ({ label, run, off: !!off, genre: genre || 'plein' })
  const M = (titre, texte, ok, champs, fait) => () => o.modale({ kicker: nomDe(d), titre, texte, ok, champs, fait })
  const rappel = (msg) => M('Rappeler le client', 'Le message apparaît dans son espace. Rien n’est envoyé sur WhatsApp.', 'Envoyer le rappel', [['Message', msg, 3]], (v) => o.faire({}, v[0], 'message', 'Rappel envoyé.'))
  const question = (suite) => M('Poser une question', 'La question apparaît dans son espace.', 'Envoyer', [['Votre question', '', 3]], (v) => o.faire(suite ? { statut: suite } : {}, v[0], 'message', 'Question envoyée.'))
  const recu = (titre, montant, suite, confirmation) => M(titre, 'Un paiement en ligne fait avancer le dossier tout seul. Ici, vérifiez la réception avant de confirmer.', 'Confirmer la réception', [['Montant reçu (FCFA)', montant, 1], ['Moyen de paiement', 'Wave', 1]], (v) => o.faire({ statut: suite }, `Reçu : ${v[0]} FCFA par ${v[1]}.`, 'etape', confirmation))
  const classer = M('Classer ce dossier ?', 'Il reste dans la fiche du client.', 'Classer', [], () => o.faire({ statut: 'classe' }, 'Classé sans suite.', 'etape', 'Dossier classé.'))
  const f = { titre: 'À VOUS DE JOUER', texte: '', gros: '', note: '', actions: [] }
  const attente = 'EN ATTENTE DU CLIENT'
  switch (d.statut) {
    case 'nouveau':
      f.texte = 'Répondez sous 24 h.'; f.gros = d.fourchette || ''; f.note = 'FCFA, fourchette vue par le client'
      f.actions = [A('Préparer le devis', o.editer), A('Poser une question', question('question'), 'blanc'), A('Décliner la demande', M('Décliner cette demande ?', 'Elle reste visible dans « Demandes », filtre Déclinée.', 'Décliner et envoyer', [['Message au client', 'Bonjour, nous ne pouvons pas prendre ce projet pour le moment. Merci de votre confiance.', 3]], (v) => o.faire({ statut: 'declinee' }, v[0], 'message', 'Demande déclinée.')), 'lien')]
      break
    case 'question':
      f.titre = attente; f.texte = 'Votre question est envoyée.'
      f.actions = [A('Relancer', rappel(`${salut}, avez-vous vu ma question ?`), 'blanc'), A('Préparer le devis quand même', o.editer, 'blanc')]
      break
    case 'declinee':
      f.titre = 'DEMANDE DÉCLINÉE'; f.texte = 'Rien à faire.'
      f.actions = [A('Rouvrir la demande', () => o.faire({ statut: 'nouveau' }, 'Demande rouverte.', 'etape', 'Demande rouverte.'), 'blanc')]
      break
    case 'envoye':
      f.titre = attente; f.texte = 'Devis envoyé, valable 7 jours.'; f.gros = `${fmt(d.total)} FCFA`
      f.actions = [A('Relancer', rappel(`${salut}, avez-vous pu regarder le devis ?`), 'blanc')]
      break
    case 'modif':
      f.texte = 'Le client veut un changement.'; f.gros = `${fmt(d.total)} FCFA`; f.note = 'Devis actuel'
      f.actions = [A('Modifier le devis', o.editer), A('Répondre sans changer', M('Répondre au client', 'Le devis reste le même et repasse en attente.', 'Envoyer', [['Votre réponse', '', 3]], (v) => o.faire({ statut: 'envoye', envoye_le: new Date().toISOString() }, v[0], 'message', 'Réponse envoyée.')), 'blanc')]
      break
    case 'refuse':
      f.texte = 'Le client a refusé.'; f.gros = `${fmt(d.total)} FCFA`
      f.actions = [A('Proposer une version réduite', o.editer), A('Classer sans suite', classer, 'blanc')]
      break
    case 'expire':
      f.texte = 'Le devis a expiré.'; f.gros = `${fmt(d.total)} FCFA`
      f.actions = [A('Réactiver 7 jours', M('Réactiver le devis', 'Le client voit ce message dans son espace.', 'Réactiver et envoyer', [['Message', `${salut}, je réactive votre devis pour 7 jours.`, 3]], (v) => o.faire({ statut: 'envoye', envoye_le: new Date().toISOString() }, v[0], 'message', 'Devis réactivé.'))), A('Classer sans suite', classer, 'blanc')]
      break
    case 'classe':
      f.titre = 'DOSSIER CLASSÉ'; f.texte = 'Rien à faire.'
      f.actions = [A('Rouvrir', o.editer, 'blanc')]
      break
    case 'acompte':
      f.titre = 'DEVIS ACCEPTÉ'; f.texte = 'Le projet démarre dès l’acompte reçu.'; f.gros = `${moitie} FCFA`; f.note = 'Acompte attendu'
      f.actions = [A('J’ai reçu l’acompte', recu('Acompte reçu ?', moitie, 'demarrage', 'Projet créé.')), A('Rappeler', rappel(`${salut}, votre projet démarre dès l’acompte de ${moitie} FCFA.`), 'blanc')]
      break
    case 'demarrage':
      f.texte = 'Annoncez une date et lancez le projet.'
      f.actions = [A('Lancer le projet', M('Lancer le projet', 'Le client voit la date dans Mon espace.', 'Informer et commencer', [['Date de livraison prévue', dans(20), 1], ['Mot au client', `${salut}, on commence.`, 3]], (v) => o.faire({ statut: 'maquettes', livraison: v[0] }, `${v[1]} Livraison prévue : ${v[0]}.`, 'message', 'Projet lancé.')))]
      break
    case 'maquettes':
      f.texte = d.question ? 'Le client doit d’abord trancher votre question.' : 'Envoyez les maquettes quand elles sont prêtes.'
      f.actions = [A('Envoyer les maquettes', M('Envoyer les maquettes', 'Le client les commente et les valide dans Mon espace.', 'Envoyer au client', [['Lien du prototype Figma', '', 1], ['Ce qu’il faut regarder', 'Le parcours principal.', 3]], (v) => o.faire({ statut: 'chez', lien_maquettes: enLien(v[0]), commentaires: [] }, `Maquettes envoyées. ${v[1]}`, 'message', 'Maquettes envoyées.'))),
        A('Point à décider', M('Point à décider', 'Une question avec deux choix évite les longs échanges.', 'Envoyer au client', [['Question', '', 2], ['Choix 1', 'Oui', 1], ['Choix 2', 'Non', 1]], (v) => o.faire({ question: v }, `À décider : ${v[0]} (${v[1]} / ${v[2]})`, 'message', 'Question envoyée.')), 'blanc', !!d.question)]
      break
    case 'chez':
      f.titre = attente; f.texte = 'Les maquettes sont chez le client.'
      f.actions = [A('Relancer', rappel(`${salut}, avez-vous pu regarder les maquettes ?`), 'blanc')]
      break
    case 'retours': {
      const reste = d.commentaires.filter((c) => !c.done).length
      f.texte = reste ? `Répondez à chaque commentaire (${reste} à traiter).` : 'Tout est traité. Renvoyez la nouvelle version.'
      f.actions = [A('Envoyer la nouvelle version', M('Envoyer la nouvelle version', 'Le client la voit dans Mon espace.', 'Envoyer', [['Lien du prototype Figma', d.lien_maquettes || '', 1], ['Ce qui a changé', 'Vos remarques sont prises en compte.', 3]], (v) => o.faire({ statut: 'chez', commentaires: [], lien_maquettes: enLien(v[0]) }, `Nouvelle version. ${v[1]}`, 'message', 'Nouvelle version envoyée.')), 'plein', reste > 0)]
      break
    }
    case 'valide':
      f.texte = 'Demandez le solde avant de livrer.'; f.gros = `${moitie} FCFA`; f.note = 'Solde'
      f.actions = [A('Demander le solde', M('Demander le solde', 'Le message apparaît dans son espace.', 'Envoyer la demande', [['Message', `${salut}, il reste ${moitie} FCFA avant la livraison.`, 3]], (v) => o.faire({ statut: 'solde' }, v[0], 'message', 'Solde demandé.')))]
      break
    case 'solde':
      f.titre = attente; f.texte = 'Les fichiers partent après le solde.'; f.gros = `${moitie} FCFA`
      f.actions = [A('J’ai reçu le solde', recu('Solde reçu ?', moitie, 'livraison', 'Solde enregistré.')), A('Rappeler', rappel(`${salut}, il reste le solde de ${moitie} FCFA.`), 'blanc')]
      break
    case 'livraison':
      f.texte = 'Tout est payé. Livrez les fichiers.'
      f.actions = [A('Livrer les fichiers', M('Livrer le projet', 'Le client reçoit le lien dans Mon espace.', 'Livrer', [['Lien des fichiers Figma', '', 1], ['Message', 'Voici vos fichiers. Vos développeurs peuvent les utiliser.', 3]], (v) => o.faire({ statut: 'livre', lien_fichiers: enLien(v[0]) }, v[1], 'message', 'Projet livré.')))]
      break
    case 'livre':
      f.titre = 'PROJET TERMINÉ'; f.texte = 'Payé et livré.'
      f.actions = [A('Publier en étude de cas', () => o.etude(nomDe(d), d.quoi), 'blanc')]
      break
    case 'a_nouveau':
      f.texte = 'Envoyez le devis de l’audit.'; f.gros = `${fmt(prixAudit)} FCFA`
      f.actions = [A('Envoyer le devis', M('Envoyer le devis d’audit', `Acompte : ${moitieAudit} FCFA, solde avant le rapport.`, 'Envoyer', [], () => o.faire({ statut: 'a_devis', total: prixAudit, version: d.version + 1, envoye_le: new Date().toISOString() }, `Devis d’audit envoyé : ${fmt(prixAudit)} FCFA.`, 'etape', 'Devis envoyé.'))), A('Poser une question', question(), 'blanc')]
      break
    case 'a_devis':
      f.titre = attente; f.texte = 'Devis d’audit envoyé.'; f.gros = `${fmt(d.total)} FCFA`
      f.actions = [A('Relancer', rappel(`${salut}, avez-vous vu le devis ?`), 'blanc')]
      break
    case 'a_refuse':
      f.titre = 'DEVIS REFUSÉ'; f.texte = 'Rien à faire.'
      f.actions = [A('Renvoyer un devis', () => o.faire({ statut: 'a_nouveau' }, 'Dossier rouvert.', 'etape', 'Dossier rouvert.'), 'blanc')]
      break
    case 'a_acompte':
      f.titre = attente; f.texte = 'L’audit commence après l’acompte.'; f.gros = `${moitie} FCFA`
      f.actions = [A('J’ai reçu l’acompte', recu('Acompte reçu ?', moitie, 'a_cours', 'L’audit peut commencer.')), A('Rappeler', rappel(`${salut}, l’audit commence dès l’acompte.`), 'blanc')]
      break
    case 'a_cours': {
      const pret = d.points.every((p) => p.trim())
      f.texte = pret ? 'Le rapport peut être marqué prêt.' : 'Notez les 3 points à corriger.'
      f.actions = [A('Rapport prêt', () => o.faire({ statut: 'a_solde', points: d.points }, `Rapport prêt. Solde de ${moitie} FCFA demandé.`, 'etape', 'Solde demandé.'), 'plein', !pret)]
      break
    }
    case 'a_solde':
      f.titre = attente; f.texte = 'Le rapport reste bloqué jusqu’au solde.'; f.gros = `${moitie} FCFA`
      f.actions = [A('J’ai reçu le solde', recu('Solde reçu ?', moitie, 'a_rapport', 'Solde enregistré.')), A('Rappeler', rappel(`${salut}, votre rapport est prêt, il reste le solde.`), 'blanc')]
      break
    case 'a_rapport':
      f.texte = 'Tout est payé. Envoyez le rapport.'
      f.actions = [A('Envoyer le rapport', M('Envoyer le rapport', 'Le client pourra poser des questions.', 'Envoyer', [['Lien du rapport (PDF sur Drive, par exemple)', '', 1], ['Mot au client', 'Voici votre rapport.', 3]], (v) => o.faire({ statut: 'a_envoye', lien_rapport: enLien(v[0]) }, v[1], 'message', 'Rapport envoyé.')))]
      break
    case 'a_envoye':
      f.titre = 'AUDIT TERMINÉ'; f.texte = 'Rapport remis.'
      break
    case 'a_question':
      f.texte = 'Le client a une question sur le rapport.'
      f.actions = [A('Répondre', M('Répondre au client', 'La réponse s’ajoute à l’échange.', 'Envoyer', [['Votre réponse', '', 3]], (v) => o.faire({ statut: 'a_envoye' }, v[0], 'message', 'Réponse envoyée.')))]
      break
    default:
  }
  return f
}
