import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import Paiement from './Paiement.jsx'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './SoldeAudit.css'
import { retourSur } from '../retour.js'

export default function SoldeAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="soldeaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="soldeaudit__section-1">
        <p className="soldeaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="soldeaudit__espace-1" aria-hidden="true" />
        <h2 className="soldeaudit__votre-rapport-est-pret-1">{"Votre rapport"}<br />{"est prêt."}</h2>
        <img className="soldeaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="soldeaudit__espace-2" aria-hidden="true" />
        <div className="soldeaudit__espace-3" aria-hidden="true" />
        <h3 className="soldeaudit__en-bref-2-problemes-1">{"En bref : 2 problèmes."}</h3>
        <div className="soldeaudit__espace-4" aria-hidden="true" />
        <div className="soldeaudit__liste-1">
          <div className="soldeaudit__etape-1-bloquant-1">
            <div className="soldeaudit__pastille-1">
              <p className="soldeaudit__x-1">{"✕"}</p>
            </div>
            <div className="soldeaudit__texte-1">
              <p className="soldeaudit__1-bloquant-1">{"1 bloquant"}</p>
            </div>
          </div>
          <div className="soldeaudit__etape-1-important-1">
            <div className="soldeaudit__pastille-2">
              <p className="soldeaudit__x-2">{"!"}</p>
            </div>
            <div className="soldeaudit__texte-2">
              <p className="soldeaudit__1-important-1">{"1 important"}</p>
            </div>
          </div>
        </div>
        <div className="soldeaudit__espace-5" aria-hidden="true" />
        <p className="soldeaudit__le-detail-s-ouvre-apres-le-s-1">{"Le détail s’ouvre après le solde."}</p>
      </div>
      <div className="soldeaudit__vague-de-section-1">
        <img className="soldeaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="soldeaudit__section-2">
        <h2 className="soldeaudit__regler-le-solde-1">{"Régler le solde."}</h2>
        <div className="soldeaudit__espace-6" aria-hidden="true" />
        <p className="soldeaudit__100-000-fcfa-1">{"100 000 FCFA"}</p>
        <div className="soldeaudit__espace-7" aria-hidden="true" />
        <p className="soldeaudit__la-seconde-moitie-1">{"La seconde moitié."}</p>
      </div>
      <div className="soldeaudit__paiement-1">
        <Paiement className="soldeaudit__paiement-solde-1" libelleTest="Test : solde reçu" onRecu={() => navigate('/audit/rapport')} />
      </div>
    </main>
  )
}
