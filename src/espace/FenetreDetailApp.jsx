import Bouton from '../devis/Bouton.jsx'
import './FenetreDetailApp.css'

export default function FenetreDetailApp({ onFermer, agir }) {
  const titre = "Maquettes d’application"
  return (
    <div className="fenetredetailapp__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredetailapp__voile-1" />
        <div className="fenetredetailapp__fenetre-1">
          <div className="fenetredetailapp__poignee-1" />
          <h3 className="fenetredetailapp__maquettes-d-application-1">{"Maquettes d’application"}</h3>
          <p className="fenetredetailapp__5-ecrans-version-mobile-rien-1">{"5 écrans, version mobile · rien ne démarre sans votre accord."}</p>
          <div className="fenetredetailapp__ligne-prix-confirme-1">
            <div className="fenetredetailapp__frame-1">
              <p className="fenetredetailapp__prix-confirme-1">{"Prix confirmé"}</p>
            </div>
            <div className="fenetredetailapp__pastille-1">
              <p className="fenetredetailapp__libelle-1">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetredetailapp__ligne-votre-accord-1">
            <div className="fenetredetailapp__frame-2">
              <p className="fenetredetailapp__votre-accord-1">{"Votre accord"}</p>
            </div>
            <div className="fenetredetailapp__pastille-2">
              <p className="fenetredetailapp__libelle-2">{"À vous"}</p>
            </div>
          </div>
          <div className="fenetredetailapp__ligne-maquettes-1">
            <div className="fenetredetailapp__frame-3">
              <p className="fenetredetailapp__maquettes-1">{"Maquettes"}</p>
            </div>
            <div className="fenetredetailapp__pastille-3">
              <p className="fenetredetailapp__libelle-3">{"À venir"}</p>
            </div>
          </div>
          <div className="fenetredetailapp__ligne-livraison-1">
            <div className="fenetredetailapp__frame-4">
              <p className="fenetredetailapp__livraison-1">{"Livraison"}</p>
            </div>
            <div className="fenetredetailapp__pastille-4">
              <p className="fenetredetailapp__libelle-4">{"À venir"}</p>
            </div>
          </div>
          <Bouton className="fenetredetailapp__bouton-1" onClick={() => agir("Voir mon devis")}>{"Voir mon devis"}</Bouton>
          <Bouton className="fenetredetailapp__bouton-2" contour onClick={() => agir("Écrire à l’équipe sur WhatsApp")}>{"Écrire à l’équipe sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
