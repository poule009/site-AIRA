import Bouton from '../devis/Bouton.jsx'
import './FenetreAcompte.css'

export default function FenetreAcompte({ onFermer, agir }) {
  const titre = "Payer l’acompte de l’audit"
  return (
    <div className="fenetreacompte__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreacompte__voile-1" />
        <div className="fenetreacompte__fenetre-1">
          <div className="fenetreacompte__poignee-1" />
          <h3 className="fenetreacompte__payer-l-acompte-de-l-audit-1">{"Payer l’acompte de l’audit"}</h3>
          <p className="fenetreacompte__le-rapport-demarre-des-que-l-1">{"Le rapport démarre dès que la première moitié est payée."}</p>
          <p className="fenetreacompte__paiement-par-wave-ou-orange--1">{"Paiement par Wave ou Orange Money."}</p>
          <Bouton className="fenetreacompte__bouton-1" onClick={() => agir("Payer l’acompte")}>{"Payer l’acompte"}</Bouton>
          <Bouton className="fenetreacompte__bouton-2" contour onClick={() => agir("Plus tard")}>{"Plus tard"}</Bouton>
        </div>
    </div>
  )
}
