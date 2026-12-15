import Bouton from '../devis/Bouton.jsx'
import './FenetreRefuse.css'

export default function FenetreRefuse({ onFermer, agir }) {
  const titre = "Devis refusé."
  return (
    <div className="fenetrerefuse__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrerefuse__voile-1" />
        <div className="fenetrerefuse__fenetre-1">
          <div className="fenetrerefuse__poignee-1" />
          <h3 className="fenetrerefuse__devis-refuse-1">{"Devis refusé."}</h3>
          <p className="fenetrerefuse__rien-ne-demarre-1">{"Rien ne démarre."}</p>
          <Bouton className="fenetrerefuse__bouton-1" onClick={() => agir("Retour à l’accueil")}>{"Retour à l’accueil"}</Bouton>
          <Bouton className="fenetrerefuse__bouton-2" contour onClick={() => agir("Besoin d’aide ?")}>{"Besoin d’aide ?"}</Bouton>
        </div>
    </div>
  )
}
