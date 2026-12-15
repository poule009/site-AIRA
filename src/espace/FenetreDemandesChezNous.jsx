import Bouton from '../devis/Bouton.jsx'
import './FenetreDemandesChezNous.css'

export default function FenetreDemandesChezNous({ onFermer, agir }) {
  const titre = "Mes demandes"
  return (
    <div className="fenetredemandescheznous__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredemandescheznous__voile-1" />
        <div className="fenetredemandescheznous__fenetre-1">
          <div className="fenetredemandescheznous__poignee-1" />
          <h3 className="fenetredemandescheznous__mes-demandes-1">{"Mes demandes"}</h3>
          <Bouton className="fenetredemandescheznous__bouton-1" contour onClick={() => agir("Nouvelle demande")}>{"Nouvelle demande"}</Bouton>
          <div className="fenetredemandescheznous__frame-1">
            <button className="fenetredemandescheznous__tab-toutes-1" type="button" onClick={() => agir("onglet:DemandesToutes")}>
              <p className="fenetredemandescheznous__libelle-1">{"Toutes"}</p>
            </button>
            <button className="fenetredemandescheznous__tab-a-vous-1" type="button" onClick={() => agir("onglet:DemandesAVous")}>
              <p className="fenetredemandescheznous__libelle-2">{"À vous"}</p>
            </button>
            <button className="fenetredemandescheznous__tab-chez-nous-1" type="button" onClick={() => agir("onglet:DemandesChezNous")}>
              <p className="fenetredemandescheznous__libelle-3">{"Chez nous"}</p>
            </button>
            <button className="fenetredemandescheznous__tab-terminees-1" type="button" onClick={() => agir("onglet:DemandesTerminees")}>
              <p className="fenetredemandescheznous__libelle-4">{"Terminées"}</p>
            </button>
          </div>
          <button className="fenetredemandescheznous__ligne-6-1" type="button" onClick={() => agir("ligne:DetailAudit")}>
            <div className="fenetredemandescheznous__frame-2">
              <p className="fenetredemandescheznous__audit-ux-express-1">{"Audit UX express"}</p>
              <p className="fenetredemandescheznous__application-de-commande-de-r-1">{"Application de commande de repas"}</p>
            </div>
            <div className="fenetredemandescheznous__pastille-1">
              <p className="fenetredemandescheznous__libelle-5">{"Audit en cours"}</p>
            </div>
          </button>
        </div>
    </div>
  )
}
