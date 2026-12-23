import { lire } from '../stockage.js'

const APPAREILS = { telephone: 'Téléphone', ordinateur: 'Ordinateur', deux: 'Téléphone et ordinateur' }
const TACHES = { inscrire: 'S’inscrire', payer: 'Payer', commander: 'Commander', autre: 'Autre' }
// Un audit : prix fixe (200 000 FCFA par appareil), aucune fourchette.
function ficheAudit(d) {
  const deux = d.appareil === 'deux'
  return {
    ...d,
    audit: true,
    prestation: 'Audit UX express',
    appareil: APPAREILS[d.appareil] || '',
    tache: TACHES[d.tache] || d.tache || '',
    fourchette: deux ? '400\u00a0000' : '200\u00a0000',
    delaiRapport: deux ? '8 jours ouvrés' : '5 jours ouvrés',
    contact: { prenom: d.prenom, canal: d.canal, numero: d.numero, email: d.email },
  }
}

// Ce que l'on sait de la personne et de sa demande, d'après ce qu'elle a rempli dans le tunnel de devis.
export function donnees() {
  const liste = lire('demandes', []) || []
  const devis = liste.filter((d) => d && d.type === 'devis')
  const audits = liste.filter((d) => d && d.type === 'audit')
  // la demande affichée est la dernière envoyée, devis ou audit
  const derniere = [...devis, ...audits].sort((a, b) => String(a.recue).localeCompare(String(b.recue))).pop() || null
  // client connecté avec un dossier : c'est la base qui fait foi
  const dossier = lire('dossier', null)
  const demande = dossier
    ? { type: 'devis', dossier: true, prestation: dossier.prestation || 'Ma demande', montant: dossier.montant, recue: dossier.date_demande, contact: { prenom: dossier.prenom || '', canal: 'email', email: dossier.email } }
    : derniere && derniere.type === 'audit' ? ficheAudit(derniere) : derniere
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
    nbDemandes: dossier ? 1 : devis.length + audits.length,
  }
}

// Ce que les écrans affichent à chaque étape : suit la vraie demande (devis ou audit).
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
export function infos() {
  const R = donnees().demande || {}
  const audit = !!R.audit
  const n = String(R.fourchette || '').replace(/[^\d–-]/g, '').split(/[–-]/).map(Number).filter(Boolean)
  // montant de démonstration du devis : le milieu de la fourchette
  const total = R.montant ? R.montant : audit ? n[0] : n.length === 2 ? Math.round((n[0] + n[1]) / 50000) * 25000 : 650000
  const suite = audit ? R.appareil : R.volume ? R.volume + ' écrans' : ''
  return {
    audit,
    reel: !!R.prestation,
    total: fmt(total),
    moitie: fmt(total / 2),
    titre: R.prestation ? R.prestation + (suite ? ' · ' + suite : '') : 'Site vitrine · Création complète',
    ligne: audit ? 'Audit UX express' : R.prestation ? R.prestation + (R.volume ? ', ' + R.volume + ' écrans' : '') : 'Application, 10 écrans',
    x: (devis, audit_) => (audit ? audit_ : devis),
  }
}
