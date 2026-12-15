import { Link } from 'react-router-dom'
import { lire } from '../stockage.js'
import { etatCanon } from './accueil/donnees.js'
import Bouton from '../devis/Bouton.jsx'
import './FenetreDocuments.css'

export default function FenetreDocuments({ onFermer, agir }) {
  const titre = "Documents"
  return (
    <div className="fenetredocuments__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredocuments__voile-1" />
        <div className="fenetredocuments__fenetre-1">
          <div className="fenetredocuments__poignee-1" />
          <h3 className="fenetredocuments__documents-1">{"Documents"}</h3>
          <div className="fenetredocuments__ligne-devis-de-l-audit-1">
            <div className="fenetredocuments__frame-1">
              <p className="fenetredocuments__devis-de-l-audit-1">{"Devis de l’audit"}</p>
              <p className="fenetredocuments__pdf-1">{"PDF"}</p>
            </div>
            <a className="fenetredocuments__pastille-1" href={`${import.meta.env.BASE_URL}pdf/devis-audit.pdf`} download>
              <p className="fenetredocuments__libelle-1">{"Télécharger"}</p>
            </a>
          </div>
          <div className="fenetredocuments__ligne-devis-des-maquettes-de-1">
            <div className="fenetredocuments__frame-2">
              <p className="fenetredocuments__devis-des-maquettes-de-site-1">{"Devis des maquettes de site"}</p>
              <p className="fenetredocuments__pdf-2">{"PDF"}</p>
            </div>
            <a className="fenetredocuments__pastille-2" href={`${import.meta.env.BASE_URL}pdf/devis-site.pdf`} download>
              <p className="fenetredocuments__libelle-2">{"Télécharger"}</p>
            </a>
          </div>
          <div className="fenetredocuments__ligne-devis-des-maquettes-d--1">
            <div className="fenetredocuments__frame-3">
              <p className="fenetredocuments__devis-des-maquettes-d-applic-1">{"Devis des maquettes d’application"}</p>
              <p className="fenetredocuments__pdf-3">{"PDF"}</p>
            </div>
            <a className="fenetredocuments__pastille-3" href={`${import.meta.env.BASE_URL}pdf/devis-application.pdf`} download>
              <p className="fenetredocuments__libelle-3">{"Télécharger"}</p>
            </a>
          </div>
          {['maquettes', 'prototype', 'solde', 'termine'].includes(etatCanon(lire('etat', 'devis'))) && (
            <div className="fenetredocuments__ligne-devis-des-maquettes-d--1">
              <div className="fenetredocuments__frame-3">
                <p className="fenetredocuments__devis-des-maquettes-d-applic-1">{"Maquettes mobiles"}</p>
                <p className="fenetredocuments__pdf-3">{"Prototype"}</p>
              </div>
              <Link className="fenetredocuments__pastille-3" to="/projet/prototype/ecrans">
                <p className="fenetredocuments__libelle-3">{"Revoir"}</p>
              </Link>
            </div>
          )}
          <div className="fenetredocuments__ligne-recu-de-l-acompte-1">
            <div className="fenetredocuments__frame-4">
              <p className="fenetredocuments__recu-de-l-acompte-1">{"Reçu de l’acompte"}</p>
              <p className="fenetredocuments__pdf-4">{"PDF"}</p>
            </div>
            <a className="fenetredocuments__pastille-4" href={`${import.meta.env.BASE_URL}pdf/recu-acompte.pdf`} download>
              <p className="fenetredocuments__libelle-4">{"Télécharger"}</p>
            </a>
          </div>
          <div className="fenetredocuments__ligne-rapport-d-audit-1">
            <div className="fenetredocuments__frame-5">
              <p className="fenetredocuments__rapport-d-audit-1">{"Rapport d’audit"}</p>
              <p className="fenetredocuments__disponible-apres-le-solde-1">{"Disponible après le solde"}</p>
            </div>
            <a className="fenetredocuments__pastille-5" href={`${import.meta.env.BASE_URL}pdf/rapport-audit.pdf`} download>
              <p className="fenetredocuments__libelle-5">{"Verrouillé"}</p>
            </a>
          </div>
          <div className="fenetredocuments__ligne-recu-du-solde-1">
            <div className="fenetredocuments__frame-6">
              <p className="fenetredocuments__recu-du-solde-1">{"Reçu du solde"}</p>
              <p className="fenetredocuments__disponible-apres-le-solde-2">{"Disponible après le solde"}</p>
            </div>
            <div className="fenetredocuments__pastille-6">
              <p className="fenetredocuments__libelle-6">{"Verrouillé"}</p>
            </div>
          </div>
        </div>
    </div>
  )
}
