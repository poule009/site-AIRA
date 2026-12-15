import Bouton from '../devis/Bouton.jsx'
import './FenetreDevis.css'

export default function FenetreDevis({ onFermer, agir }) {
  const titre = ""
  return (
    <div className="fenetredevis__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredevis__voile-1" />
        <div className="fenetredevis__fenetre-1">
          <div className="fenetredevis__poignee-1" />
          <div className="fenetredevis__frame-1">
            <p className="fenetredevis__265-000-1">{"265 000"}</p>
            <p className="fenetredevis__fcfa-1">{"FCFA"}</p>
          </div>
          <div className="fenetredevis__pastille-1">
            <p className="fenetredevis__libelle-1">{"Prix ferme"}</p>
          </div>
          <div className="fenetredevis__frame-2">
            <p className="fenetredevis__ecrans-1">{"Écrans"}</p>
            <p className="fenetredevis__6-1">{"6"}</p>
          </div>
          <div className="fenetredevis__frame-3">
            <p className="fenetredevis__version-1">{"Version"}</p>
            <p className="fenetredevis__mobile-1">{"Mobile"}</p>
          </div>
          <div className="fenetredevis__frame-4">
            <p className="fenetredevis__tests-1">{"Tests"}</p>
            <p className="fenetredevis__non-inclus-1">{"Non inclus"}</p>
          </div>
          <div className="fenetredevis__frame-5">
            <p className="fenetredevis__delai-1">{"Délai"}</p>
            <p className="fenetredevis__a-confirmer-1">{"À confirmer"}</p>
          </div>
          <div className="fenetredevis__frame-6">
            <p className="fenetredevis__paiement-1">{"Paiement"}</p>
            <p className="fenetredevis__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
          </div>
          <Bouton className="fenetredevis__bouton-1" onClick={() => agir("Accepter le devis")}>{"Accepter le devis"}</Bouton>
          <Bouton className="fenetredevis__bouton-2" contour onClick={() => agir("Modifier")}>{"Modifier"}</Bouton>
          <Bouton className="fenetredevis__bouton-3" contour onClick={() => agir("Reporter")}>{"Reporter"}</Bouton>
          <Bouton className="fenetredevis__bouton-4" contour onClick={() => agir("Refuser")}>{"Refuser"}</Bouton>
        </div>
    </div>
  )
}
