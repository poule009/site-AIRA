import Bouton from '../devis/Bouton.jsx'
import './FenetreDemandesAVous.css'

export default function FenetreDemandesAVous({ onFermer, agir }) {
  const titre = "Mes demandes"
  return (
    <div className="fenetredemandesavous__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredemandesavous__voile-1" />
        <div className="fenetredemandesavous__fenetre-1">
          <div className="fenetredemandesavous__poignee-1" />
          <h3 className="fenetredemandesavous__mes-demandes-1">{"Mes demandes"}</h3>
          <Bouton className="fenetredemandesavous__bouton-1" contour onClick={() => agir("Nouvelle demande")}>{"Nouvelle demande"}</Bouton>
          <div className="fenetredemandesavous__frame-1">
            <button className="fenetredemandesavous__tab-toutes-1" type="button" onClick={() => agir("onglet:DemandesToutes")}>
              <p className="fenetredemandesavous__libelle-1">{"Toutes"}</p>
            </button>
            <button className="fenetredemandesavous__tab-a-vous-1" type="button" onClick={() => agir("onglet:DemandesAVous")}>
              <p className="fenetredemandesavous__libelle-2">{"À vous"}</p>
            </button>
            <button className="fenetredemandesavous__tab-chez-nous-1" type="button" onClick={() => agir("onglet:DemandesChezNous")}>
              <p className="fenetredemandesavous__libelle-3">{"Chez nous"}</p>
            </button>
            <button className="fenetredemandesavous__tab-terminees-1" type="button" onClick={() => agir("onglet:DemandesTerminees")}>
              <p className="fenetredemandesavous__libelle-4">{"Terminées"}</p>
            </button>
          </div>
          <button className="fenetredemandesavous__ligne-6-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandesavous__frame-2">
              <p className="fenetredemandesavous__audit-ux-express-1">{"Audit UX express"}</p>
            </div>
            <div className="fenetredemandesavous__pastille-1">
              <p className="fenetredemandesavous__libelle-5">{"Acompte à payer"}</p>
            </div>
          </button>
          <button className="fenetredemandesavous__ligne-7-1" type="button" onClick={() => agir("ligne:DetailSite")}>
            <div className="fenetredemandesavous__frame-3">
              <p className="fenetredemandesavous__maquettes-de-site-1">{"Maquettes de site"}</p>
              <p className="fenetredemandesavous__6-ecrans-version-mobile-1">{"6 écrans, version mobile"}</p>
            </div>
            <div className="fenetredemandesavous__pastille-2">
              <p className="fenetredemandesavous__libelle-6">{"Prototype prêt"}</p>
            </div>
          </button>
          <button className="fenetredemandesavous__ligne-8-1" type="button" onClick={() => agir("ligne:DetailApp")}>
            <div className="fenetredemandesavous__frame-4">
              <p className="fenetredemandesavous__maquettes-d-application-1">{"Maquettes d’application"}</p>
              <p className="fenetredemandesavous__5-ecrans-version-mobile-1">{"5 écrans, version mobile"}</p>
            </div>
            <div className="fenetredemandesavous__pastille-3">
              <p className="fenetredemandesavous__libelle-7">{"Devis prêt"}</p>
            </div>
          </button>
        </div>
    </div>
  )
}
