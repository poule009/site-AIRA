import Bouton from '../devis/Bouton.jsx'
import './FenetreDevisAccepte.css'

export default function FenetreDevisAccepte({ onFermer, agir }) {
  const titre = "Devis accepté"
  return (
    <div className="fenetredevisaccepte__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredevisaccepte__voile-1" />
        <div className="fenetredevisaccepte__fenetre-1">
          <div className="fenetredevisaccepte__poignee-1" />
          <h3 className="fenetredevisaccepte__devis-accepte-1">{"Devis accepté"}</h3>
          <p className="fenetredevisaccepte__avant-le-demarrage-il-reste--1">{"Avant le démarrage, il reste le paiement par Wave ou Orange Money. Ses conditions sont à confirmer."}</p>
          <Bouton className="fenetredevisaccepte__bouton-1" onClick={() => agir("Payer l’acompte")}>{"Payer l’acompte"}</Bouton>
          <Bouton className="fenetredevisaccepte__bouton-2" contour onClick={() => agir("Voir mon devis")}>{"Voir mon devis"}</Bouton>
          <Bouton className="fenetredevisaccepte__bouton-3" contour onClick={() => agir("Écrire au designer sur WhatsApp")}>{"Écrire au designer sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
