import { useState } from 'react'
import Bouton from './Bouton.jsx'
import './FeuilleAutreSite.css'

export default function FeuilleAutreSite({ onFermer, onAjouter }) {
  const titre = "Quelle page ?"
  const [valeur, setValeur] = useState('')
  const ajouter = () => valeur.trim() && onAjouter(valeur.trim())
  return (
    <div className="feuilleautresite__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleautresite__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleautresite__panneau-1">
          <h2 className="feuilleautresite__quelle-page-1">{"Quelle page ?"}</h2>
          <div className="feuilleautresite__espace-1" aria-hidden="true" />
          <p className="feuilleautresite__son-prix-sera-fixe-dans-votr-1">{"Son prix sera fixé dans votre devis."}</p>
          <div className="feuilleautresite__espace-2" aria-hidden="true" />
          <div className="feuilleautresite__zone-de-texte-1">
            <textarea className="feuilleautresite__exemple-une-page-equipe-1" autoFocus value={valeur} onChange={(e) => setValeur(e.target.value)} placeholder="Exemple : une page Équipe." aria-label="Quelle page ?" />
          </div>
          <div className="feuilleautresite__espace-3" aria-hidden="true" />
          <Bouton className="feuilleautresite__bouton-1" inactif={!valeur.trim()} onClick={ajouter}>Ajouter à ma demande</Bouton>
          <div className="feuilleautresite__espace-4" aria-hidden="true" />
          <button className="feuilleautresite__annuler-1" type="button" onClick={onFermer}>
            <p className="feuilleautresite__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
