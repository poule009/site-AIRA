import Bouton from '../devis/Bouton.jsx'
import './FenetrePrototype.css'

export default function FenetrePrototype({ onFermer, agir }) {
  const titre = "Essayer votre prototype"
  return (
    <div className="fenetreprototype__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreprototype__voile-1" />
        <div className="fenetreprototype__fenetre-1">
          <div className="fenetreprototype__poignee-1" />
          <h3 className="fenetreprototype__essayer-votre-prototype-1">{"Essayer votre prototype"}</h3>
          <p className="fenetreprototype__maquettes-de-site-un-tour-de-1">{"Maquettes de site · un tour de retours est compris."}</p>
          <Bouton className="fenetreprototype__bouton-1" onClick={() => agir("Voir le prototype")}>{"Voir le prototype"}</Bouton>
          <Bouton className="fenetreprototype__bouton-2" contour onClick={() => agir("Écrire au designer sur WhatsApp")}>{"Écrire au designer sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
