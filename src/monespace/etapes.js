// Ce que voit le client à chaque étape de son dossier, et la frise commune à Mon espace et à l'administration.
export const fmt = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
export const F = (n) => `${fmt(n)} FCFA`
export const jour = (d) => (d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '')

export const estAudit = (d) => d.statut.startsWith('a_')
export const acompteDe = (d) => Math.round((d.montant || d.total || 0) / 2)
export const soldeDe = (d) => (d.montant || d.total || 0) - acompteDe(d)
export const acompteRegle = (d) => ['demarrage', 'maquettes', 'chez', 'retours', 'valide', 'solde', 'livraison', 'livre', 'a_cours', 'a_solde', 'a_rapport', 'a_envoye', 'a_question'].includes(d.statut)
export const soldeRegle = (d) => ['livraison', 'livre', 'a_rapport', 'a_envoye', 'a_question'].includes(d.statut)
export const paye = (d) => (soldeRegle(d) ? d.total : acompteRegle(d) ? acompteDe(d) : 0)

// Les cinq étapes de la frise
export const ETAPES_PROJET = ['Demande', 'Devis', 'Maquettes', 'Solde', 'Fichiers']
export const ETAPES_AUDIT = ['Demande', 'Acompte', 'Audit', 'Solde', 'Rapport']
const POSITION = {
  nouveau: 1, question: 1, modif: 1, envoye: 1, acompte: 1, refuse: 1, expire: 1, declinee: 0, classe: 0,
  demarrage: 2, maquettes: 2, chez: 2, retours: 2, valide: 3, solde: 3, livraison: 4, livre: 5,
  a_nouveau: 0, a_devis: 1, a_acompte: 1, a_refuse: 1, a_cours: 2, a_solde: 3, a_rapport: 5, a_envoye: 5, a_question: 5,
}
export const etapesDe = (d) => (estAudit(d) ? ETAPES_AUDIT : ETAPES_PROJET)
export const etapeDe = (d) => POSITION[d.statut] ?? 0

/* Pour le client : { qui: 'client' | 'aira' | 'fini', titre, texte, bouton, page | lien } */
export function pourLeClient(d) {
  const reste = F(d.total - paye(d))
  const aira = (titre, texte = 'Rien à faire pour l’instant.') => ({ qui: 'aira', titre, texte })
  const fini = (titre, texte = '', bouton, lien) => ({ qui: 'fini', titre, texte, bouton, lien })
  const vous = (titre, texte, bouton, page) => ({ qui: 'client', titre, texte, bouton, page })
  switch (d.statut) {
    case 'nouveau': case 'question': case 'modif': case 'a_nouveau':
      return aira('AIRA prépare votre devis.', 'Vous le recevrez ici sous 48 h. Rien à faire pour l’instant.')
    case 'envoye': case 'a_devis':
      return vous('À vous : votre devis est prêt.', `${F(d.total)} en tout. Vous payez la moitié pour commencer.`, 'Voir mon devis', 'devis')
    case 'acompte': case 'a_acompte':
      return vous('À vous : payez pour commencer.', `Il reste l’acompte de ${F(acompteDe(d))}.`, 'Voir mon devis', 'devis')
    case 'demarrage': case 'maquettes':
      return aira('AIRA dessine vos écrans.', d.livraison ? `Ils seront prêts vers le ${d.livraison}. Rien à faire pour l’instant.` : undefined)
    case 'chez':
      return vous('À vous : vos maquettes sont prêtes.', 'Dites ce qu’il faut changer, ou validez.', 'Voir mes maquettes', 'maquettes')
    case 'retours': return aira('AIRA fait vos retouches.')
    case 'valide': case 'solde':
      return vous('À vous : validez et payez le solde.', `Il reste ${reste}. Vos fichiers arrivent ensuite.`, 'Payer le solde', 'solde')
    case 'livraison': return aira('AIRA prépare vos fichiers.', 'Vous les recevrez ici sous 24 h. Rien à faire pour l’instant.')
    case 'livre': return fini('Vos fichiers sont prêts.', 'Merci pour votre confiance.', d.lien_fichiers && 'Ouvrir mes fichiers', d.lien_fichiers)
    case 'a_cours': return aira('AIRA analyse votre site.')
    case 'a_solde':
      return vous('À vous : votre rapport est prêt.', `Payez le solde de ${reste} pour l’ouvrir.`, 'Payer le solde', 'solde')
    case 'a_rapport': case 'a_envoye': case 'a_question':
      return fini('Votre rapport est prêt.', 'Merci pour votre confiance.', d.lien_rapport && 'Ouvrir mon rapport', d.lien_rapport)
    case 'refuse': case 'a_refuse': return fini('Devis refusé.')
    case 'expire': return fini('Devis expiré.')
    default: return fini('Demande déclinée.')
  }
}
