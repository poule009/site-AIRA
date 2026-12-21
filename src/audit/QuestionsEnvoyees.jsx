import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import svgbfdfd036 from '../assets/svg/icone-bfdfd036.svg'
import './QuestionsEnvoyees.css'
import { retourSur } from '../retour.js'

export default function QuestionsEnvoyees({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="questionsenvoyees__racine">
      <HeaderAudit onRetour={undefined} onMenu={onMenu} />
      <div className="questionsenvoyees__section-1">
        <div className="questionsenvoyees__coche-1">
          <img className="questionsenvoyees__icone-1" src={svgbfdfd036} alt="" aria-hidden="true" />
        </div>
        <div className="questionsenvoyees__espace-1" aria-hidden="true" />
        <h2 className="questionsenvoyees__questions-envoyees-1">{"Questions"}<br />{"envoyées."}</h2>
        <img className="questionsenvoyees__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="questionsenvoyees__espace-2" aria-hidden="true" />
        <p className="questionsenvoyees__nous-vous-repondons-par-what-1">{"Nous vous répondons par WhatsApp ou par e-mail, selon votre choix."}</p>
        <div className="questionsenvoyees__espace-3" aria-hidden="true" />
        <p className="questionsenvoyees__c-etait-votre-serie-de-quest-1">{"C’était votre série de questions comprise dans l’audit."}</p>
        <div className="questionsenvoyees__espace-4" aria-hidden="true" />
        <div className="questionsenvoyees__recap-demande-1">
          <p className="questionsenvoyees__c-etait-votre-serie-de-quest-2">{"Votre question"}</p>
          <p className="questionsenvoyees__nous-vous-repondons-par-what-2">{"Pourquoi corriger le bouton en premier ?"}</p>
        </div>
        <div className="questionsenvoyees__espace-5" aria-hidden="true" />
        <Bouton className="questionsenvoyees__bouton-revenir-au-rapport-1" onClick={() => navigate('/audit/rapport')}>{"Revenir au rapport"}</Bouton>
      </div>
    </main>
  )
}
