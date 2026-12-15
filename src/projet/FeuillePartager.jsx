import Bouton from '../devis/Bouton.jsx'
import './FeuillePartager.css'

export default function FeuillePartager({ onFermer }) {
  const titre = "Partager le bilan."
  const copier = () => { navigator.clipboard?.writeText(window.location.href); onFermer() }
  return (
    <div className="feuillepartager__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillepartager__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillepartager__panneau-1">
          <h2 className="feuillepartager__partager-le-bilan-1">{"Partager le bilan."}</h2>
          <div className="feuillepartager__espace-1" aria-hidden="true" />
          <p className="feuillepartager__la-personne-qui-recoit-le-li-1">{"La personne qui reçoit le lien peut lire le bilan, sans le modifier."}</p>
          <div className="feuillepartager__espace-2" aria-hidden="true" />
          <Bouton className="feuillepartager__bouton-1" onClick={() => copier()}>{"Copier le lien"}</Bouton>
          <div className="feuillepartager__espace-3" aria-hidden="true" />
          <button className="feuillepartager__annuler-1" type="button" onClick={onFermer}>
            <p className="feuillepartager__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
