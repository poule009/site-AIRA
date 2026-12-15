import Bouton from '../devis/Bouton.jsx'
import './FeuilleRefuser1.css'

export default function FeuilleRefuser1({ onFermer, onConfirmer }) {
  const titre = "Ne pas appliquer ?"
  return (
    <div className="feuillerefuser1__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillerefuser1__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillerefuser1__panneau-1">
          <h2 className="feuillerefuser1__ne-pas-appliquer-1">{"Ne pas appliquer ?"}</h2>
          <div className="feuillerefuser1__espace-1" aria-hidden="true" />
          <p className="feuillerefuser1__risque-des-personnes-peuvent-1">{"Risque : des personnes peuvent rester bloquées ici. Vous pouvez encore changer d’avis avant l’envoi."}</p>
          <div className="feuillerefuser1__espace-2" aria-hidden="true" />
          <Bouton className="feuillerefuser1__bouton-1" onClick={() => onConfirmer()}>{"Confirmer mon choix"}</Bouton>
          <div className="feuillerefuser1__espace-3" aria-hidden="true" />
          <button className="feuillerefuser1__annuler-1" type="button" onClick={onFermer}>
            <p className="feuillerefuser1__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
