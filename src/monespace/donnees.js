import { lire } from '../stockage.js'

// Ce que l'on sait de la personne et de sa demande, d'après ce qu'elle a rempli dans le tunnel de devis.
export function donnees() {
  const liste = lire('demandes', []) || []
  const devis = liste.filter((d) => d && d.type === 'devis')
  const demande = devis.length ? devis[devis.length - 1] : null
  const audits = liste.filter((d) => d && d.type === 'audit')
  const profil = lire('espace.profil', null)
  const contact = (demande && demande.contact) || {}
  const prenom = (profil && profil.nom) || (contact.prenom || (audits.length && audits[audits.length - 1].prenom) || '').trim()
  const jour = (iso) => { try { return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) } catch (e) { return '' } }
  return {
    demande,
    audits,
    prenom,
    prenomCourt: prenom.split(' ')[0] || '',
    nom: prenom,
    wa: (profil && profil.wa) || contact.numero || '',
    mail: (profil && profil.mail) || contact.email || '',
    canal: (profil && profil.canal) || (contact.canal === 'email' ? 'E-mail' : 'WhatsApp'),
    jour: demande ? jour(demande.recue) : '',
    nbDemandes: (demande ? 1 : 0) + audits.length,
  }
}
