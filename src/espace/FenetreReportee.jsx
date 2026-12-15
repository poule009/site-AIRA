import Bouton from '../devis/Bouton.jsx'
import './FenetreReportee.css'

export default function FenetreReportee({ onFermer, agir }) {
  const titre = "Réponse reportée."
  return (
    <div className="fenetrereportee__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrereportee__voile-1" />
        <div className="fenetrereportee__fenetre-1">
          <div className="fenetrereportee__poignee-1" />
          <h3 className="fenetrereportee__reponse-reportee-1">{"Réponse reportée."}</h3>
          <p className="fenetrereportee__votre-devis-vous-attend-dans-1">{"Votre devis vous attend dans Mon espace."}</p>
          <Bouton className="fenetrereportee__bouton-1" onClick={() => agir("Retour à mon projet")}>{"Retour à mon projet"}</Bouton>
          <Bouton className="fenetrereportee__bouton-2" contour onClick={() => agir("Besoin d’aide ?")}>{"Besoin d’aide ?"}</Bouton>
        </div>
    </div>
  )
}
