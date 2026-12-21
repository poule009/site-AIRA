import Bouton from '../devis/Bouton.jsx'
import { useNavigate } from 'react-router-dom'
import { envoyerDemande } from '../devis/envoi.js'
import { ecrire } from '../stockage.js'
import './FeuilleValider.css'
import { retourSur } from '../retour.js'

export default function FeuilleValider({ onFermer }) {
  const titre = "Valider les maquettes ?"
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const valider = () => { envoyerDemande('maquettes-validees', {}); ecrire('etat', 'solde'); navigate('/projet/maquettes-validees') }
  return (
    <div className="feuillevalider__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillevalider__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillevalider__panneau-1">
          <h2 className="feuillevalider__valider-les-maquettes-1">{"Valider les maquettes ?"}</h2>
          <div className="feuillevalider__espace-1" aria-hidden="true" />
          <p className="feuillevalider__vous-confirmez-qu-elles-vous-1">{"Vous confirmez qu’elles vous conviennent. Un écran ajouté ensuite fera l’objet d’un nouveau devis."}</p>
          <div className="feuillevalider__espace-2" aria-hidden="true" />
          <Bouton className="feuillevalider__bouton-1" onClick={() => valider()}>{"Valider"}</Bouton>
          <div className="feuillevalider__espace-3" aria-hidden="true" />
          <button className="feuillevalider__annuler-1" type="button" onClick={onFermer}>
            <p className="feuillevalider__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
