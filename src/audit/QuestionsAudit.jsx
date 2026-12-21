import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import { useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './QuestionsAudit.css'
import { retourSur } from '../retour.js'

export default function QuestionsAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const [texte, setTexte] = useState('')
  const envoyer = () => { envoyerDemande('audit-questions', { texte }); navigate('/audit/questions/envoyees') }
  return (
    <main className="questionsaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="questionsaudit__section-1">
        <p className="questionsaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="questionsaudit__espace-1" aria-hidden="true" />
        <h2 className="questionsaudit__vos-questions-1">{"Vos"}<br />{"questions."}</h2>
        <img className="questionsaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="questionsaudit__espace-2" aria-hidden="true" />
        <p className="questionsaudit__ecrivez-toutes-vos-questions-1">{"Écrivez toutes vos questions ici. Vous les envoyez en une seule fois, sous 7 jours."}</p>
      </div>
      <div className="questionsaudit__formulaire-questions-1">
        <div className="questionsaudit__zone-1">
          <p className="questionsaudit__libelle-1">{"Vos questions"}</p>
          <textarea className="questionsaudit__zone-saisie-1" aria-label="Vos questions" value={texte} onChange={(e) => setTexte(e.target.value)}>
            <p className="questionsaudit__valeur-1">{"Touchez pour écrire"}</p>
          </textarea>
          <p className="questionsaudit__aide-1">{"Exemple : pourquoi corriger le bouton en premier ?"}</p>
        </div>
        <div className="questionsaudit__espace-3" aria-hidden="true" />
        <Bouton className="questionsaudit__bouton-envoyer-mes-questions-1" inactif={!texte.trim()} onClick={() => envoyer()}>{"Envoyer mes questions"}</Bouton>
        <div className="questionsaudit__espace-4" aria-hidden="true" />
      </div>
    </main>
  )
}
