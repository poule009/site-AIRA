import Bouton from '../devis/Bouton.jsx'
import './FenetreSuivi.css'

export default function FenetreSuivi({ onFermer, agir }) {
  const titre = "Suivi du projet"
  return (
    <div className="fenetresuivi__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetresuivi__voile-1" />
        <div className="fenetresuivi__fenetre-1">
          <div className="fenetresuivi__poignee-1" />
          <h3 className="fenetresuivi__suivi-du-projet-1">{"Suivi du projet"}</h3>
          <p className="fenetresuivi__etape-4-sur-5-1">{"Étape 4 sur 5."}</p>
          <div className="fenetresuivi__ligne-demande-envoyee-1">
            <div className="fenetresuivi__frame-1">
              <p className="fenetresuivi__demande-envoyee-1">{"Demande envoyée"}</p>
            </div>
            <div className="fenetresuivi__pastille-1">
              <p className="fenetresuivi__libelle-1">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetresuivi__ligne-prix-confirme-1">
            <div className="fenetresuivi__frame-2">
              <p className="fenetresuivi__prix-confirme-1">{"Prix confirmé"}</p>
            </div>
            <div className="fenetresuivi__pastille-2">
              <p className="fenetresuivi__libelle-2">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetresuivi__ligne-votre-accord-1">
            <div className="fenetresuivi__frame-3">
              <p className="fenetresuivi__votre-accord-1">{"Votre accord"}</p>
            </div>
            <div className="fenetresuivi__pastille-3">
              <p className="fenetresuivi__libelle-3">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetresuivi__ligne-maquettes-1">
            <div className="fenetresuivi__frame-4">
              <p className="fenetresuivi__maquettes-1">{"Maquettes"}</p>
            </div>
            <div className="fenetresuivi__pastille-4">
              <p className="fenetresuivi__libelle-4">{"En cours"}</p>
            </div>
          </div>
          <div className="fenetresuivi__ligne-livraison-1">
            <div className="fenetresuivi__frame-5">
              <p className="fenetresuivi__livraison-1">{"Livraison"}</p>
            </div>
            <div className="fenetresuivi__pastille-5">
              <p className="fenetresuivi__libelle-5">{"À venir"}</p>
            </div>
          </div>
        </div>
    </div>
  )
}
