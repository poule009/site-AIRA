import Bouton from '../devis/Bouton.jsx'
import './FenetreAide.css'

export default function FenetreAide({ onFermer, agir }) {
  const titre = "Besoin d’aide ?"
  return (
    <div className="fenetreaide__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreaide__voile-1" />
        <div className="fenetreaide__fenetre-1">
          <div className="fenetreaide__poignee-1" />
          <h3 className="fenetreaide__besoin-d-aide-1">{"Besoin d’aide ?"}</h3>
          <p className="fenetreaide__ecrivez-au-designer-sur-what-1">{"Écrivez au designer sur WhatsApp."}</p>
          <Bouton className="fenetreaide__bouton-1" onClick={() => agir("Écrire au designer sur WhatsApp")}>{"Écrire au designer sur WhatsApp"}</Bouton>
          <Bouton className="fenetreaide__bouton-2" contour onClick={() => agir("Fermer")}>{"Fermer"}</Bouton>
        </div>
    </div>
  )
}
