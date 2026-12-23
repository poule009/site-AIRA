import './Planche.css'

// Petit aperçu d'un design system : couleurs, typographie, bouton, champ.
export default function Planche() {
  return (
    <div className="planche" aria-hidden="true">
      <div className="planche__couleurs"><span /><span /><span /><span /></div>
      <div className="planche__rang">
        <div className="planche__carte planche__type">Aa</div>
        <div className="planche__carte planche__pile"><span className="planche__bouton">Continuer</span><span className="planche__bouton planche__bouton--vide">Retour</span></div>
      </div>
      <div className="planche__carte planche__champ"><span>Votre prénom</span><i /></div>
    </div>
  )
}
