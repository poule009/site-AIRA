import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import svgbfdfd036 from '../assets/svg/icone-bfdfd036.svg'
import './CorrectionDemandee.css'
import { retourSur } from '../retour.js'

export default function CorrectionDemandee({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="correctiondemandee__racine">
      <HeaderAudit onRetour={undefined} onMenu={onMenu} />
      <div className="correctiondemandee__section-1">
        <div className="correctiondemandee__coche-1">
          <img className="correctiondemandee__icone-1" src={svgbfdfd036} alt="" aria-hidden="true" />
        </div>
        <div className="correctiondemandee__espace-1" aria-hidden="true" />
        <h2 className="correctiondemandee__demande-envoyee-1">{"Demande"}<br />{"envoyée."}</h2>
        <img className="correctiondemandee__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="correctiondemandee__espace-2" aria-hidden="true" />
        <p className="correctiondemandee__nous-vous-repondons-par-what-1">{"Nous vous répondons par WhatsApp ou par e-mail, à partir des problèmes de votre audit."}</p>
        <div className="correctiondemandee__espace-3" aria-hidden="true" />
        <p className="correctiondemandee__les-corrections-font-l-objet-1">{"Les corrections font l’objet d’un devis à part."}</p>
        <div className="correctiondemandee__espace-4" aria-hidden="true" />
        <div className="correctiondemandee__recap-demande-1">
          <p className="correctiondemandee__les-corrections-font-l-objet-2">{"Votre demande"}</p>
          <p className="correctiondemandee__nous-vous-repondons-par-what-2">{"Audit UX express"}</p>
          <p className="correctiondemandee__nous-vous-repondons-par-what-3">{"200 000 FCFA · 5 jours ouvrés"}</p>
        </div>
        <div className="correctiondemandee__espace-5" aria-hidden="true" />
        <Bouton className="correctiondemandee__bouton-retour-a-l-offre-1" onClick={() => navigate('/audit')}>{"Retour à l’offre"}</Bouton>
      </div>
    </main>
  )
}
