import Bouton from '../devis/Bouton.jsx'
import './FenetreEnvoyee.css'

export default function FenetreEnvoyee({ onFermer, agir }) {
  const titre = "Demande envoyée."
  return (
    <div className="fenetreenvoyee__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreenvoyee__voile-1" />
        <div className="fenetreenvoyee__fenetre-1">
          <div className="fenetreenvoyee__poignee-1" />
          <h3 className="fenetreenvoyee__demande-envoyee-1">{"Demande envoyée."}</h3>
          <p className="fenetreenvoyee__la-reponse-arrivera-sur-what-1">{"La réponse arrivera sur WhatsApp au 77 123 45 67."}</p>
          <div className="fenetreenvoyee__ligne-demande-envoyee-1">
            <div className="fenetreenvoyee__frame-1">
              <p className="fenetreenvoyee__demande-envoyee-2">{"Demande envoyée"}</p>
            </div>
            <div className="fenetreenvoyee__pastille-1">
              <p className="fenetreenvoyee__libelle-1">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetreenvoyee__ligne-reponse-sur-whatsapp-1">
            <div className="fenetreenvoyee__frame-2">
              <p className="fenetreenvoyee__reponse-sur-whatsapp-1">{"Réponse sur WhatsApp"}</p>
            </div>
            <div className="fenetreenvoyee__pastille-2">
              <p className="fenetreenvoyee__libelle-2">{"Ensuite"}</p>
            </div>
          </div>
          <div className="fenetreenvoyee__ligne-votre-accord-avant-tou-1">
            <div className="fenetreenvoyee__frame-3">
              <p className="fenetreenvoyee__votre-accord-avant-tout-dema-1">{"Votre accord avant tout démarrage"}</p>
            </div>
            <div className="fenetreenvoyee__pastille-3">
              <p className="fenetreenvoyee__libelle-3">{"Ensuite"}</p>
            </div>
          </div>
          <Bouton className="fenetreenvoyee__bouton-1" onClick={() => agir("Retour à mon projet")}>{"Retour à mon projet"}</Bouton>
          <Bouton className="fenetreenvoyee__bouton-2" contour onClick={() => agir("Besoin d’aide ?")}>{"Besoin d’aide ?"}</Bouton>
        </div>
    </div>
  )
}
