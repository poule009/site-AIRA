import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ecrire } from '../stockage.js'
import { envoyerDemande } from '../devis/envoi.js'
import './FeuilleRetouche.css'
import { retourSur } from '../retour.js'

export default function FeuilleRetouche({ onFermer }) {
  const titre = "Votre retouche."
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const [texte, setTexte] = useState('')
  const envoyer = () => { envoyerDemande('retouche', { texte }); ecrire('projet', 'retouche'); navigate('/projet/prototype/retouche-envoyee') }
  return (
    <div className="feuilleretouche__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleretouche__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleretouche__panneau-1">
          <h2 className="feuilleretouche__votre-retouche-1">{"Votre retouche."}</h2>
          <div className="feuilleretouche__espace-1" aria-hidden="true" />
          <p className="feuilleretouche__ecran-1-accueil-1">{"Écran 1 · Accueil"}</p>
          <div className="feuilleretouche__espace-2" aria-hidden="true" />
          <textarea className="feuilleretouche__zone-de-texte-1" aria-label="Votre retouche" value={texte} onChange={(e) => setTexte(e.target.value)}>
            <p className="feuilleretouche__exemple-le-bouton-est-trop-p-1">{"Exemple : le bouton est trop petit."}</p>
          </textarea>
          <div className="feuilleretouche__espace-3" aria-hidden="true" />
          <Bouton className="feuilleretouche__bouton-1" inactif={!texte.trim()} onClick={() => envoyer()}>{"Envoyer la retouche"}</Bouton>
          <div className="feuilleretouche__espace-4" aria-hidden="true" />
          <button className="feuilleretouche__annuler-1" type="button" onClick={onFermer}>
            <p className="feuilleretouche__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
