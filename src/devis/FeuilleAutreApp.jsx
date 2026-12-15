import { useState } from 'react'
import Bouton from './Bouton.jsx'
import './FeuilleAutreApp.css'

export default function FeuilleAutreApp({ onFermer, onAjouter }) {
  const titre = "Quel écran ?"
  const [valeur, setValeur] = useState('')
  const ajouter = () => valeur.trim() && onAjouter(valeur.trim())
  return (
    <div className="feuilleautreapp__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleautreapp__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleautreapp__panneau-1">
          <h2 className="feuilleautreapp__quel-ecran-1">{"Quel écran ?"}</h2>
          <div className="feuilleautreapp__espace-1" aria-hidden="true" />
          <p className="feuilleautreapp__son-prix-sera-fixe-dans-votr-1">{"Son prix sera fixé dans votre devis."}</p>
          <div className="feuilleautreapp__espace-2" aria-hidden="true" />
          <div className="feuilleautreapp__zone-de-texte-1">
            <textarea className="feuilleautreapp__exemple-un-ecran-favoris-1" autoFocus value={valeur} onChange={(e) => setValeur(e.target.value)} placeholder="Exemple : un écran Favoris." aria-label="Quel écran ?" />
          </div>
          <div className="feuilleautreapp__espace-3" aria-hidden="true" />
          <Bouton className="feuilleautreapp__bouton-1" inactif={!valeur.trim()} onClick={ajouter}>Ajouter à ma demande</Bouton>
          <div className="feuilleautreapp__espace-4" aria-hidden="true" />
          <button className="feuilleautreapp__annuler-1" type="button" onClick={onFermer}>
            <p className="feuilleautreapp__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
