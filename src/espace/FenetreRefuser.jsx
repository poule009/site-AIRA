import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import './FenetreRefuser.css'

export default function FenetreRefuser({ onFermer, agir }) {
  const titre = "Refuser ce devis ?"
  const [texte, setTexte] = useState('')
  return (
    <div className="fenetrerefuser__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrerefuser__voile-1" />
        <div className="fenetrerefuser__fenetre-1">
          <div className="fenetrerefuser__poignee-1" />
          <h3 className="fenetrerefuser__refuser-ce-devis-1">{"Refuser ce devis ?"}</h3>
          <p className="fenetrerefuser__rien-ne-demarre-vous-pouvez--1">{"Rien ne démarre. Vous pouvez dire pourquoi."}</p>
          <div className="fenetrerefuser__champ-1">
            <textarea className="fenetrerefuser__votre-raison-facultatif-1" aria-label="Votre raison (facultatif)" placeholder="Votre raison (facultatif)" value={texte} onChange={(e) => setTexte(e.target.value)} />
          </div>
          <Bouton className="fenetrerefuser__bouton-1" encre onClick={() => agir("Refuser le devis", texte)}>{"Refuser le devis"}</Bouton>
          <Bouton className="fenetrerefuser__bouton-2" contour onClick={() => agir("Annuler", texte)}>{"Annuler"}</Bouton>
        </div>
    </div>
  )
}
