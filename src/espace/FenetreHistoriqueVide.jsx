import Bouton from '../devis/Bouton.jsx'
import './FenetreHistoriqueVide.css'

export default function FenetreHistoriqueVide({ onFermer, agir }) {
  const titre = "Historique"
  return (
    <div className="fenetrehistoriquevide__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrehistoriquevide__voile-1" />
        <div className="fenetrehistoriquevide__fenetre-1">
          <div className="fenetrehistoriquevide__poignee-1" />
          <h3 className="fenetrehistoriquevide__historique-1">{"Historique"}</h3>
          <p className="fenetrehistoriquevide__chaque-etape-de-votre-projet-1">{"Chaque étape de votre projet s’écrira ici."}</p>
          <Bouton className="fenetrehistoriquevide__bouton-1" contour onClick={() => agir("Fermer")}>{"Fermer"}</Bouton>
        </div>
    </div>
  )
}
