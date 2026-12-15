import Bouton from '../devis/Bouton.jsx'
import './FenetreSolde.css'

export default function FenetreSolde({ onFermer, agir }) {
  const titre = "Régler le solde de l’audit"
  return (
    <div className="fenetresolde__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetresolde__voile-1" />
        <div className="fenetresolde__fenetre-1">
          <div className="fenetresolde__poignee-1" />
          <h3 className="fenetresolde__regler-le-solde-de-l-audit-1">{"Régler le solde de l’audit"}</h3>
          <p className="fenetresolde__le-rapport-complet-s-ouvre-a-1">{"Le rapport complet s’ouvre après le solde."}</p>
          <p className="fenetresolde__paiement-par-wave-ou-orange--1">{"Paiement par Wave ou Orange Money."}</p>
          <Bouton className="fenetresolde__bouton-1" onClick={() => agir("Régler le solde")}>{"Régler le solde"}</Bouton>
          <Bouton className="fenetresolde__bouton-2" contour onClick={() => agir("Plus tard")}>{"Plus tard"}</Bouton>
        </div>
    </div>
  )
}
