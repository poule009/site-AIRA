import Bouton from '../devis/Bouton.jsx'
import './FenetreReporter.css'

export default function FenetreReporter({ onFermer, agir }) {
  const titre = "Répondre plus tard ?"
  return (
    <div className="fenetrereporter__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrereporter__voile-1" />
        <div className="fenetrereporter__fenetre-1">
          <div className="fenetrereporter__poignee-1" />
          <h3 className="fenetrereporter__repondre-plus-tard-1">{"Répondre plus tard ?"}</h3>
          <p className="fenetrereporter__rien-ne-demarre-sans-votre-a-1">{"Rien ne démarre sans votre accord. Votre devis reste dans Mon espace."}</p>
          <Bouton className="fenetrereporter__bouton-1" onClick={() => agir("Reporter ma réponse")}>{"Reporter ma réponse"}</Bouton>
          <Bouton className="fenetrereporter__bouton-2" contour onClick={() => agir("Annuler")}>{"Annuler"}</Bouton>
        </div>
    </div>
  )
}
