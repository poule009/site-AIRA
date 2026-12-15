import Bouton from '../devis/Bouton.jsx'
import './FenetreDevisVide.css'

export default function FenetreDevisVide({ onFermer, agir }) {
  const titre = "Mon devis"
  return (
    <div className="fenetredevisvide__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredevisvide__voile-1" />
        <div className="fenetredevisvide__fenetre-1">
          <div className="fenetredevisvide__poignee-1" />
          <h3 className="fenetredevisvide__mon-devis-1">{"Mon devis"}</h3>
          <p className="fenetredevisvide__pas-encore-de-devis-calculez-1">{"Pas encore de devis. Calculez votre prix en 2 minutes."}</p>
          <Bouton className="fenetredevisvide__bouton-1" onClick={() => agir("Calculer mon prix")}>{"Calculer mon prix"}</Bouton>
        </div>
    </div>
  )
}
