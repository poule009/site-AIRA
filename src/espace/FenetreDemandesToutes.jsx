import Bouton from '../devis/Bouton.jsx'
import './FenetreDemandesToutes.css'

export default function FenetreDemandesToutes({ onFermer, agir }) {
  const titre = "Mes demandes"
  return (
    <div className="fenetredemandestoutes__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredemandestoutes__voile-1" />
        <div className="fenetredemandestoutes__fenetre-1">
          <div className="fenetredemandestoutes__poignee-1" />
          <h3 className="fenetredemandestoutes__mes-demandes-1">{"Mes demandes"}</h3>
          <Bouton className="fenetredemandestoutes__bouton-1" contour onClick={() => agir("Nouvelle demande")}>{"Nouvelle demande"}</Bouton>
          <div className="fenetredemandestoutes__frame-1">
            <button className="fenetredemandestoutes__tab-toutes-1" type="button" onClick={() => agir("onglet:DemandesToutes")}>
              <p className="fenetredemandestoutes__libelle-1">{"Toutes"}</p>
            </button>
            <button className="fenetredemandestoutes__tab-a-vous-1" type="button" onClick={() => agir("onglet:DemandesAVous")}>
              <p className="fenetredemandestoutes__libelle-2">{"À vous"}</p>
            </button>
            <button className="fenetredemandestoutes__tab-chez-nous-1" type="button" onClick={() => agir("onglet:DemandesChezNous")}>
              <p className="fenetredemandestoutes__libelle-3">{"Chez nous"}</p>
            </button>
            <button className="fenetredemandestoutes__tab-terminees-1" type="button" onClick={() => agir("onglet:DemandesTerminees")}>
              <p className="fenetredemandestoutes__libelle-4">{"Terminées"}</p>
            </button>
          </div>
          <button className="fenetredemandestoutes__ligne-6-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandestoutes__frame-2">
              <p className="fenetredemandestoutes__audit-ux-express-1">{"Audit UX express"}</p>
            </div>
            <div className="fenetredemandestoutes__pastille-1">
              <p className="fenetredemandestoutes__libelle-5">{"Acompte à payer"}</p>
            </div>
          </button>
          <button className="fenetredemandestoutes__ligne-7-1" type="button" onClick={() => agir("ligne:DetailSite")}>
            <div className="fenetredemandestoutes__frame-3">
              <p className="fenetredemandestoutes__maquettes-de-site-1">{"Maquettes de site"}</p>
              <p className="fenetredemandestoutes__6-ecrans-version-mobile-1">{"6 écrans, version mobile"}</p>
            </div>
            <div className="fenetredemandestoutes__pastille-2">
              <p className="fenetredemandestoutes__libelle-6">{"Prototype prêt"}</p>
            </div>
          </button>
          <button className="fenetredemandestoutes__ligne-8-1" type="button" onClick={() => agir("ligne:DetailApp")}>
            <div className="fenetredemandestoutes__frame-4">
              <p className="fenetredemandestoutes__maquettes-d-application-1">{"Maquettes d’application"}</p>
              <p className="fenetredemandestoutes__5-ecrans-version-mobile-1">{"5 écrans, version mobile"}</p>
            </div>
            <div className="fenetredemandestoutes__pastille-3">
              <p className="fenetredemandestoutes__libelle-7">{"Devis prêt"}</p>
            </div>
          </button>
          <button className="fenetredemandestoutes__ligne-9-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandestoutes__frame-5">
              <p className="fenetredemandestoutes__audit-ux-express-2">{"Audit UX express"}</p>
              <p className="fenetredemandestoutes__application-de-commande-de-r-1">{"Application de commande de repas"}</p>
            </div>
            <div className="fenetredemandestoutes__pastille-4">
              <p className="fenetredemandestoutes__libelle-8">{"Audit en cours"}</p>
            </div>
          </button>
          <button className="fenetredemandestoutes__ligne-10-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandestoutes__frame-6">
              <p className="fenetredemandestoutes__audit-ux-express-3">{"Audit UX express"}</p>
              <p className="fenetredemandestoutes__site-de-reservation-1">{"Site de réservation"}</p>
            </div>
            <div className="fenetredemandestoutes__pastille-5">
              <p className="fenetredemandestoutes__libelle-9">{"Rapport ouvert"}</p>
            </div>
          </button>
        </div>
    </div>
  )
}
