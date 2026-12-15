import Bouton from '../devis/Bouton.jsx'
import './FenetreDemandesTerminees.css'

export default function FenetreDemandesTerminees({ onFermer, agir }) {
  const titre = "Mes demandes"
  return (
    <div className="fenetredemandesterminees__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredemandesterminees__voile-1" />
        <div className="fenetredemandesterminees__fenetre-1">
          <div className="fenetredemandesterminees__poignee-1" />
          <h3 className="fenetredemandesterminees__mes-demandes-1">{"Mes demandes"}</h3>
          <Bouton className="fenetredemandesterminees__bouton-1" contour onClick={() => agir("Nouvelle demande")}>{"Nouvelle demande"}</Bouton>
          <div className="fenetredemandesterminees__frame-1">
            <button className="fenetredemandesterminees__tab-toutes-1" type="button" onClick={() => agir("onglet:DemandesToutes")}>
              <p className="fenetredemandesterminees__libelle-1">{"Toutes"}</p>
            </button>
            <button className="fenetredemandesterminees__tab-a-vous-1" type="button" onClick={() => agir("onglet:DemandesAVous")}>
              <p className="fenetredemandesterminees__libelle-2">{"À vous"}</p>
            </button>
            <button className="fenetredemandesterminees__tab-chez-nous-1" type="button" onClick={() => agir("onglet:DemandesChezNous")}>
              <p className="fenetredemandesterminees__libelle-3">{"Chez nous"}</p>
            </button>
            <button className="fenetredemandesterminees__tab-terminees-1" type="button" onClick={() => agir("onglet:DemandesTerminees")}>
              <p className="fenetredemandesterminees__libelle-4">{"Terminées"}</p>
            </button>
          </div>
          <button className="fenetredemandesterminees__ligne-6-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandesterminees__frame-2">
              <p className="fenetredemandesterminees__audit-ux-express-1">{"Audit UX express"}</p>
              <p className="fenetredemandesterminees__site-de-reservation-1">{"Site de réservation"}</p>
            </div>
            <div className="fenetredemandesterminees__pastille-1">
              <p className="fenetredemandesterminees__libelle-5">{"Rapport ouvert"}</p>
            </div>
          </button>
        </div>
    </div>
  )
}
