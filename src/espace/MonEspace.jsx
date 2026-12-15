import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ouvrirWhatsApp } from '../devis/whatsapp.js'
import { envoyerDemande } from '../devis/envoi.js'
import { ecrire, lire } from '../stockage.js'
import AccueilMobile from './accueil/AccueilMobile.jsx'
import { etatCanon } from './accueil/donnees.js'
import FenetreDevis from './FenetreDevis.jsx'
import FenetreDevisAccepte from './FenetreDevisAccepte.jsx'
import FenetreCode from './FenetreCode.jsx'
import FenetreModifier from './FenetreModifier.jsx'
import FenetreEnvoyee from './FenetreEnvoyee.jsx'
import FenetreReporter from './FenetreReporter.jsx'
import FenetreReportee from './FenetreReportee.jsx'
import FenetreRefuser from './FenetreRefuser.jsx'
import FenetreRefuse from './FenetreRefuse.jsx'
import FenetreAcompte from './FenetreAcompte.jsx'
import FenetreSolde from './FenetreSolde.jsx'
import FenetrePrototype from './FenetrePrototype.jsx'
import FenetreAide from './FenetreAide.jsx'
import FenetreDocuments from './FenetreDocuments.jsx'
import FenetreHistorique from './FenetreHistorique.jsx'
import FenetreSuivi from './FenetreSuivi.jsx'
import FenetreDetailAudit from './FenetreDetailAudit.jsx'
import FenetreDetailSite from './FenetreDetailSite.jsx'
import FenetreDetailApp from './FenetreDetailApp.jsx'
import FenetreDevisVide from './FenetreDevisVide.jsx'
import FenetreDocumentsVide from './FenetreDocumentsVide.jsx'
import FenetreHistoriqueVide from './FenetreHistoriqueVide.jsx'
import FenetreErreurEnvoi from './FenetreErreurEnvoi.jsx'
import FenetrePaiementEchoue from './FenetrePaiementEchoue.jsx'
import FenetreDemandesToutes from './FenetreDemandesToutes.jsx'
import FenetreDemandesAVous from './FenetreDemandesAVous.jsx'
import FenetreDemandesChezNous from './FenetreDemandesChezNous.jsx'
import FenetreDemandesTerminees from './FenetreDemandesTerminees.jsx'
import FenetreAucuneDemande from './FenetreAucuneDemande.jsx'

const FENETRES = {
  Devis: FenetreDevis, DevisAccepte: FenetreDevisAccepte, Code: FenetreCode, Modifier: FenetreModifier, Envoyee: FenetreEnvoyee,
  Reporter: FenetreReporter, Reportee: FenetreReportee, Refuser: FenetreRefuser, Refuse: FenetreRefuse, Acompte: FenetreAcompte,
  Solde: FenetreSolde, Prototype: FenetrePrototype, Aide: FenetreAide, Documents: FenetreDocuments, Historique: FenetreHistorique,
  Suivi: FenetreSuivi, DetailAudit: FenetreDetailAudit, DetailSite: FenetreDetailSite, DetailApp: FenetreDetailApp,
  DevisVide: FenetreDevisVide, DocumentsVide: FenetreDocumentsVide, HistoriqueVide: FenetreHistoriqueVide,
  ErreurEnvoi: FenetreErreurEnvoi, PaiementEchoue: FenetrePaiementEchoue,
  DemandesToutes: FenetreDemandesToutes, DemandesAVous: FenetreDemandesAVous, DemandesChezNous: FenetreDemandesChezNous,
  DemandesTerminees: FenetreDemandesTerminees, AucuneDemande: FenetreAucuneDemande,
}
const DEMANDES = { demandes: 'DemandesToutes', vide: 'AucuneDemande' }

// Sans serveur, « Mon espace » montre le parcours d'une demande d'exemple.
// La fenêtre « Mes demandes » s'ouvre avec /mon-espace?fenetre=demandes (ou ?fenetre=vide pour « Aucune demande »).
// L'état affiché se choisit avec l'adresse : /mon-espace?etat=devis (devis, acompte, maquettes, prototype, solde, termine, refuse, nouveau).
export default function MonEspace() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const memorise = lire('etat', null)
  const initial = etatCanon(params.get('etat') || memorise)
  const [etat, setEtat] = useState(initial)
  useEffect(() => { ecrire('etat', etat) }, [etat])
  const [fenetre, setFenetre] = useState(DEMANDES[params.get('fenetre')] ?? null)
  useEffect(() => { if (DEMANDES[params.get('fenetre')]) setFenetre(DEMANDES[params.get('fenetre')]) }, [params])
  const fermer = () => setFenetre(null)
  const wa = (message) => ouvrirWhatsApp(message)

  const ouvrir = (tuile) => {
    if (tuile === 'devis') setFenetre(etat === 'nouveau' ? 'DevisVide' : etat === 'devis' ? 'Devis' : etat === 'refuse' ? 'Refuse' : 'DevisAccepte')
    else if (tuile === 'documents') setFenetre(etat === 'nouveau' ? 'DocumentsVide' : 'Documents')
    else if (tuile === 'historique') setFenetre(etat === 'nouveau' ? 'HistoriqueVide' : 'Historique')
    else if (tuile === 'aide') setFenetre('Aide')
    else if (tuile === 'suivi') setFenetre('Suivi')
    else if (tuile === 'modifier') setFenetre('Modifier')
  }

  const agirPage = (label) => {
    if (label === 'Voir mon devis') setFenetre('Devis')
    else if (label === 'Payer l’acompte') setFenetre('Acompte')
    else if (label === 'Régler le solde') setFenetre('Solde')
    else if (label === 'Essayer le prototype') setFenetre('Prototype')
    else if (label === 'Voir mes documents') setFenetre('Documents')
    else if (label === 'Donner mon retour') {
      const p = lire('projet', null)
      navigate(p === 'decisions' ? '/projet/bilan' : p === 'retouche' ? '/projet/decisions' : '/projet/prototype')
    }
    else if (label === 'Demander un devis' || label === 'Démarrer mon projet') navigate('/devis')
  }

  const agirFenetre = (label, texte) => {
    if (/WhatsApp/.test(label)) return wa('Bonjour, j’ai une question sur mon projet AIRA.')
    if (label.startsWith('onglet:') || label.startsWith('ligne:')) return setFenetre(label.split(':')[1])
    if (label === 'Nouvelle demande') return navigate('/devis')
    if (fenetre === 'AucuneDemande') return navigate('/devis')
    if (fenetre === 'Prototype' && label === 'Voir le prototype') return navigate('/projet/prototype')
    if (fenetre === 'DetailAudit' && label === 'Voir le rapport') return navigate('/audit/rapport')
    if (fenetre === 'Acompte' && label === 'Payer l’acompte') return navigate('/audit/acompte')
    if (fenetre === 'DevisAccepte' && label === 'Payer l’acompte') return navigate('/mon-espace/acompte')
    if (fenetre === 'Solde' && label === 'Régler le solde') return navigate('/audit/solde')
    const suite = {
      Devis: { 'Accepter le devis': 'Code', Modifier: 'Modifier', Reporter: 'Reporter', Refuser: 'Refuser' },
      DevisAccepte: { 'Voir mon devis': 'Devis' },
      Envoyee: { 'Besoin d’aide ?': 'Aide' }, Reportee: { 'Besoin d’aide ?': 'Aide' }, Refuse: { 'Besoin d’aide ?': 'Aide' },
      DetailApp: { 'Voir mon devis': 'Devis' },
    }[fenetre]
    if (suite && label in suite) return setFenetre(suite[label])
    if (fenetre === 'Code' && label === 'Confirmer') { envoyerDemande('devis-accepte', {}); setEtat('acompte'); return setFenetre('DevisAccepte') }
    if (fenetre === 'Modifier' && label === 'Envoyer ma demande') { envoyerDemande('devis-modification', { texte }); return setFenetre('Envoyee') }
    if (fenetre === 'Reporter' && label === 'Reporter ma réponse') { envoyerDemande('devis-report', {}); return setFenetre('Reportee') }
    if (fenetre === 'Refuser' && label === 'Refuser le devis') { envoyerDemande('devis-refus', { raison: texte }); setEtat('refuse'); return setFenetre('Refuse') }
    if (fenetre === 'Refuse' && label === 'Retour à l’accueil') return navigate('/')
    if (fenetre === 'DevisVide' && label === 'Calculer mon prix') return navigate('/devis')
    return fermer()
  }

  const Fenetre = fenetre && FENETRES[fenetre]
  return (
    <>
      <AccueilMobile etat={etat} ouvrir={ouvrir} agir={agirPage} />
      {Fenetre && <Fenetre onFermer={fermer} agir={agirFenetre} />}
    </>
  )
}
