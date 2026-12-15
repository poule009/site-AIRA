import Bouton from './Bouton.jsx'
import './FeuillePrix.css'

export default function FeuillePrix({ onFermer }) {
  const titre = 'Le calcul du prix'
  return (
    <div className="feuilleprix__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleprix__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleprix__panneau-1">
          <h2 className="feuilleprix__le-calcul-du-prix-1">{"Le calcul du prix"}</h2>
          <div className="feuilleprix__espace-1" aria-hidden="true" />
          <p className="feuilleprix__ecran-simple-25-000-fcfa-ecr-1">{"Écran simple : 25 000 FCFA"}<br />{"Écran standard : 50 000 FCFA"}<br />{"Écran complexe : 90 000 FCFA"}<br />{"Chaque version dessinée compte comme un écran."}</p>
          <div className="feuilleprix__espace-2" aria-hidden="true" />
          <div className="feuilleprix__espace-3" aria-hidden="true" />
          <Bouton className="feuilleprix__bouton-1" onClick={onFermer}>Fermer</Bouton>
        </div>
    </div>
  )
}
