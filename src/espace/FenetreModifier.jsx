import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import './FenetreModifier.css'

export default function FenetreModifier({ onFermer, agir }) {
  const titre = "Que voulez-vous changer ?"
  const [texte, setTexte] = useState('')
  return (
    <div className="fenetremodifier__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetremodifier__voile-1" />
        <div className="fenetremodifier__fenetre-1">
          <div className="fenetremodifier__poignee-1" />
          <h3 className="fenetremodifier__que-voulez-vous-changer-1">{"Que voulez-vous changer ?"}</h3>
          <p className="fenetremodifier__ecrivez-le-avec-vos-mots-1">{"Écrivez-le avec vos mots."}</p>
          <div className="fenetremodifier__champ-1">
            <textarea className="fenetremodifier__exemple-ajouter-un-ecran-de--1" aria-label="Exemple : ajouter un écran de paiement" placeholder="Exemple : ajouter un écran de paiement" value={texte} onChange={(e) => setTexte(e.target.value)} />
          </div>
          <Bouton className="fenetremodifier__bouton-1" onClick={() => agir("Envoyer ma demande", texte)}>{"Envoyer ma demande"}</Bouton>
        </div>
    </div>
  )
}
