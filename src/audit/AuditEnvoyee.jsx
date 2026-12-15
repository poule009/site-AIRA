import { useNavigate } from 'react-router-dom'
import { useAudit } from './AuditContext.jsx'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import svgbfdfd036 from '../assets/svg/icone-bfdfd036.svg'
import './AuditEnvoyee.css'

export default function AuditEnvoyee({ onMenu }) {
  const navigate = useNavigate()
  const d = useAudit()
  const suivre = () => navigate('/connexion', { state: { canal: d.canal, valeur: d.canal === 'whatsapp' ? d.numero : d.email } })
  return (
    <main className="auditenvoyee__racine">
      <HeaderAudit onMenu={onMenu} />
      <div className="auditenvoyee__section-1">
        <div className="auditenvoyee__coche-1">
          <img className="auditenvoyee__icone-1" src={svgbfdfd036} alt="" aria-hidden="true" />
        </div>
        <div className="auditenvoyee__espace-1" aria-hidden="true" />
        <h2 className="auditenvoyee__demande-envoyee-1">{"Demande"}<br />{"envoyée."}</h2>
        <img className="auditenvoyee__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="auditenvoyee__espace-2" aria-hidden="true" />
        <p className="auditenvoyee__votre-devis-arrive-sous-24-h-1">{"Nous confirmons sous 24 h ouvrées que votre tâche est faisable, au même prix, par WhatsApp ou par e-mail, selon votre choix."}</p>
        <div className="auditenvoyee__espace-3" aria-hidden="true" />
        <p className="auditenvoyee__vous-n-avez-rien-a-payer-ava-1">{"Vous n’avez rien à payer avant d’avoir accepté."}</p>
        <div className="auditenvoyee__espace-4" aria-hidden="true" />
        <Bouton className="auditenvoyee__bouton-retour-a-l-offre-1" onClick={suivre}>Suivre ma demande</Bouton>
        <div className="auditenvoyee__espace-5" aria-hidden="true" />
        <button className="auditenvoyee__simulation-1" type="button" onClick={() => navigate("/audit/devis")}>
          <p className="auditenvoyee__test-voir-le-devis-1">{"Simulation : réponse d’AIRA"}</p>
        </button>
      </div>
    </main>
  )
}
