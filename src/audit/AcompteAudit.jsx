import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import Paiement from './Paiement.jsx'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './AcompteAudit.css'
import { retourSur } from '../retour.js'

export default function AcompteAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="acompteaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="acompteaudit__section-1">
        <p className="acompteaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="acompteaudit__espace-1" aria-hidden="true" />
        <h2 className="acompteaudit__regler-l-acompte-1">{"Régler"}<br />{"l’acompte."}</h2>
        <img className="acompteaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="acompteaudit__espace-2" aria-hidden="true" />
        <div className="acompteaudit__espace-3" aria-hidden="true" />
        <p className="acompteaudit__100-000-fcfa-1">{"100 000 FCFA"}</p>
        <div className="acompteaudit__espace-4" aria-hidden="true" />
        <p className="acompteaudit__la-premiere-moitie-pour-dema-1">{"La première moitié, pour démarrer."}</p>
        <div className="acompteaudit__espace-5" aria-hidden="true" />
        <p className="acompteaudit__les-100-000-fcfa-restants-qu-1">{"Les 100 000 FCFA restants quand le rapport est prêt."}</p>
      </div>
      <div className="acompteaudit__vague-de-section-1">
        <img className="acompteaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="acompteaudit__section-2">
        <h2 className="acompteaudit__comment-payer-1">{"Comment payer ?"}</h2>
      </div>
      <div className="acompteaudit__paiement-1">
        <Paiement className="acompteaudit__paiement-acompte-1" libelleTest="Test : acompte reçu" onRecu={() => navigate('/audit/suivi')} />
      </div>
    </main>
  )
}
