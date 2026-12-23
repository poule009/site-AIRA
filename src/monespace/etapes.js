// Ce que la personne lit à chaque étape de son dossier.
export const fmt = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
export const jour = (d) => (d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '')
export const quand = (d) => new Date(d).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

export const estAudit = (d) => d.statut.startsWith('a_')
export const acompteDe = (d) => Math.round((d.montant || d.total || 0) / 2)
export const soldeDe = (d) => (d.montant || d.total || 0) - acompteDe(d)
export const acompteRegle = (d) => ['demarrage', 'maquettes', 'chez', 'retours', 'valide', 'solde', 'livraison', 'livre', 'a_cours', 'a_solde', 'a_rapport', 'a_envoye', 'a_question'].includes(d.statut)
export const soldeRegle = (d) => ['livraison', 'livre', 'a_rapport', 'a_envoye', 'a_question'].includes(d.statut)
export const devisVisible = (d) => d.version > 0 && d.total > 0

export const NOMS = ['Demande', 'Devis', 'Acompte', 'Maquettes', 'Livraison']
export const NOMS_AUDIT = ['Demande', 'Accord', 'Acompte', 'Audit', 'Rapport']
const POSITION = { nouveau: 1, question: 1, declinee: -1, envoye: 1, modif: 1, refuse: -1, expire: 1, classe: -1, acompte: 2, demarrage: 3, maquettes: 3, chez: 3, retours: 3, valide: 3, solde: 4, livraison: 4, livre: 5, a_nouveau: 1, a_devis: 1, a_refuse: -1, a_acompte: 2, a_cours: 3, a_solde: 4, a_rapport: 4, a_envoye: 5, a_question: 5 }
export const position = (d) => POSITION[d.statut]

const attente = ['#fbe8ee', '#a1123f']
const aVous = ['#1c1220', '#ffffff']
const fini = ['#e4f3ea', '#17613c']
const clos = ['#efeaf2', '#4a4050']

// renvoie { pastille, couleurs, titre, texte, aVous, chezNous }
export function etape(d) {
  const e = (pastille, couleurs, titre, texte, aVousTexte = 'rien pour l’instant', chezNous = '') => ({ pastille, couleurs, titre, texte, aVous: aVousTexte, chezNous })
  switch (d.statut) {
    case 'nouveau': return e('En cours d’étude', attente, 'Nous étudions votre demande.', 'Elle est bien reçue. Nous revenons vers vous ici avec un devis détaillé.', undefined, 'Nous préparons votre devis.')
    case 'question': return e('Une question pour vous', aVous, 'Nous avons une question.', 'Répondez dans « Échanges » pour que nous puissions préparer votre devis.', 'répondre à notre question')
    case 'declinee': return e('Clôturée', clos, 'Cette demande est clôturée.', 'Nous ne pouvons pas prendre ce projet pour le moment.')
    case 'envoye': return e('Devis à valider', aVous, 'Votre devis est prêt.', 'Prenez le temps de le lire. Rien ne démarre sans votre accord.', 'lire et répondre au devis')
    case 'modif': return e('Devis en révision', attente, 'Nous revoyons votre devis.', 'Votre demande de changement est bien reçue.', undefined, 'Nous modifions le devis.')
    case 'refuse': return e('Devis refusé', clos, 'Vous avez refusé ce devis.', 'Nous pouvons vous proposer une version réduite. Écrivez-nous si vous le souhaitez.')
    case 'expire': return e('Devis expiré', clos, 'Votre devis a expiré.', 'Il était valable 7 jours. Écrivez-nous pour le réactiver.', 'nous écrire si le projet tient toujours')
    case 'classe': return e('Clôturée', clos, 'Cette demande est clôturée.', 'Elle n’ira pas plus loin. Vous pouvez en lancer une nouvelle quand vous voulez.')
    case 'acompte': return e('Acompte à régler', aVous, 'Un dernier pas avant le lancement.', 'L’acompte permet de réserver votre place dans notre planning.', 'régler l’acompte')
    case 'demarrage': return e('Acompte reçu', attente, 'C’est parti.', 'Acompte reçu, merci. Nous vous annonçons bientôt la date de livraison.', undefined, 'Nous préparons le lancement.')
    case 'maquettes': return e('Maquettes en cours', attente, 'Vos maquettes sont en cours.', d.livraison ? `L’équipe dessine vos écrans. Livraison prévue : ${d.livraison}.` : 'L’équipe dessine vos écrans.', d.question ? 'trancher une question' : undefined, 'Nous dessinons vos écrans.')
    case 'chez': return e('Maquettes à valider', aVous, 'Vos maquettes sont prêtes.', 'Regardez chaque écran à votre rythme. Validez, ou demandez des retouches.', 'regarder les maquettes')
    case 'retours': return e('Retouches en cours', attente, 'Vos remarques sont reçues.', 'Nous y répondons puis nous vous envoyons une nouvelle version.', undefined, 'Nous reprenons les maquettes.')
    case 'valide': return e('Maquettes validées', fini, 'Maquettes validées.', 'Merci. Nous vous envoyons la demande de solde.', undefined, 'Nous préparons la livraison.')
    case 'solde': return e('Solde à régler', aVous, 'Dernière étape : le solde.', 'Réglez le solde pour recevoir tous vos fichiers.', 'régler le solde')
    case 'livraison': return e('Livraison en préparation', attente, 'Solde reçu, merci.', 'Nous préparons vos fichiers.', undefined, 'Nous préparons vos fichiers.')
    case 'livre': return e('Terminée', fini, 'Votre projet est livré.', 'Merci pour votre confiance. Vos fichiers sont disponibles.')
    case 'a_nouveau': return e('En cours d’étude', attente, 'Nous étudions votre demande.', 'Elle est bien reçue. Nous vérifions que l’audit est faisable.', undefined, 'Nous vérifions que l’audit est faisable.')
    case 'a_devis': return e('Accord à donner', aVous, 'Votre audit est confirmé.', 'Le prix est fixe. Rien ne démarre sans votre accord.', 'donner votre accord')
    case 'a_refuse': return e('Clôturée', clos, 'Cette demande est clôturée.', 'Vous pouvez en lancer une nouvelle quand vous voulez.')
    case 'a_acompte': return e('Acompte à régler', aVous, 'Un dernier pas avant l’audit.', 'L’audit commence après l’acompte.', 'régler l’acompte')
    case 'a_cours': return e('Audit en cours', attente, 'Votre audit est en cours.', 'Acompte reçu, merci. L’équipe vérifie votre parcours.', undefined, 'Nous vérifions votre parcours.')
    case 'a_solde': return e('Solde à régler', aVous, 'Votre rapport est prêt.', 'Réglez le solde pour le recevoir.', 'régler le solde')
    case 'a_rapport': return e('Rapport en préparation', attente, 'Solde reçu, merci.', 'Nous vous envoyons le rapport.', undefined, 'Nous envoyons votre rapport.')
    case 'a_envoye': return e('Terminée', fini, 'Votre rapport est livré.', 'Merci pour votre confiance. Vous pouvez nous poser vos questions.')
    default: return e('Question envoyée', attente, 'Nous lisons votre question.', 'Nous vous répondons dans « Échanges ».', undefined, 'Nous préparons la réponse.')
  }
}
