import Bouton from '../devis/Bouton.jsx'
import './FenetreDocumentsVide.css'

export default function FenetreDocumentsVide({ onFermer, agir }) {
  const titre = "Documents"
  return (
    <div className="fenetredocumentsvide__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredocumentsvide__voile-1" />
        <div className="fenetredocumentsvide__fenetre-1">
          <div className="fenetredocumentsvide__poignee-1" />
          <h3 className="fenetredocumentsvide__documents-1">{"Documents"}</h3>
          <p className="fenetredocumentsvide__rien-a-lire-vos-fichiers-arr-1">{"Rien à lire. Vos fichiers arriveront ici dès la première maquette."}</p>
          <Bouton className="fenetredocumentsvide__bouton-1" contour onClick={() => agir("Fermer")}>{"Fermer"}</Bouton>
        </div>
    </div>
  )
}
