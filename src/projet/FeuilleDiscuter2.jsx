import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import './FeuilleDiscuter2.css'

export default function FeuilleDiscuter2({ onFermer, onEnvoyer }) {
  const titre = "Votre question."
  const [texte, setTexte] = useState('')
  return (
    <div className="feuillediscuter2__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillediscuter2__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillediscuter2__panneau-1">
          <h2 className="feuillediscuter2__votre-question-1">{"Votre question."}</h2>
          <div className="feuillediscuter2__espace-1" aria-hidden="true" />
          <p className="feuillediscuter2__la-reponse-arrivera-sur-what-1">{"La réponse arrivera sur WhatsApp."}</p>
          <div className="feuillediscuter2__espace-2" aria-hidden="true" />
          <textarea className="feuillediscuter2__zone-de-texte-1" aria-label="Votre question" value={texte} onChange={(e) => setTexte(e.target.value)}>
            <p className="feuillediscuter2__exemple-peut-on-faire-autrem-1">{"Exemple : peut-on faire autrement ?"}</p>
          </textarea>
          <div className="feuillediscuter2__espace-3" aria-hidden="true" />
          <Bouton className="feuillediscuter2__bouton-1" inactif={!texte.trim()} onClick={() => onEnvoyer(texte)}>{"Envoyer ma question"}</Bouton>
          <div className="feuillediscuter2__espace-4" aria-hidden="true" />
          <button className="feuillediscuter2__annuler-1" type="button" onClick={onFermer}>
            <p className="feuillediscuter2__annuler-2">{"Annuler"}</p>
          </button>
        </div>
    </div>
  )
}
