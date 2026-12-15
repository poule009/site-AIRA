import Bouton from '../devis/Bouton.jsx'
import './FeuilleRefuser2.css'

export default function FeuilleRefuser2({ onFermer, onConfirmer }) {
  const titre = "Ne pas appliquer ?"
  return (
    <div className="feuillerefuser2__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillerefuser2__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillerefuser2__panneau-1">
          <h2 className="feuillerefuser2__ne-pas-appliquer-1">{"Ne pas appliquer ?"}</h2>
          <div className="feuillerefuser2__espace-1" aria-hidden="true" />
          <p className="feuillerefuser2__risque-des-personnes-peuvent-1">{"Risque : des personnes peuvent choisir la mauvaise date. Vous pouvez encore changer d’avis avant l’envoi."}</p>
          <div className="feuillerefuser2__espace-2" aria-hidden="true" />
          <Bouton className="feuillerefuser2__bouton-1" onClick={() => onConfirmer()}>{"Confirmer mon choix"}</Bouton>
          <div className="feuillerefuser2__espace-3" aria-hidden="true" />
          <button className="feuillerefuser2__annuler-1" type="button" onClick={onFermer}>
            <p className="feuillerefuser2__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
