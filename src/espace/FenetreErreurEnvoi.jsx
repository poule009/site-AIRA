import Bouton from '../devis/Bouton.jsx'
import './FenetreErreurEnvoi.css'

export default function FenetreErreurEnvoi({ onFermer, agir }) {
  const titre = "Envoi impossible"
  return (
    <div className="fenetreerreurenvoi__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreerreurenvoi__voile-1" />
        <div className="fenetreerreurenvoi__fenetre-1">
          <div className="fenetreerreurenvoi__poignee-1" />
          <h3 className="fenetreerreurenvoi__envoi-impossible-1">{"Envoi impossible"}</h3>
          <p className="fenetreerreurenvoi__verifiez-votre-connexion-et--1">{"Vérifiez votre connexion et réessayez."}</p>
          <Bouton className="fenetreerreurenvoi__bouton-1" onClick={() => agir("Réessayer")}>{"Réessayer"}</Bouton>
          <Bouton className="fenetreerreurenvoi__bouton-2" contour onClick={() => agir("Fermer")}>{"Fermer"}</Bouton>
        </div>
    </div>
  )
}
