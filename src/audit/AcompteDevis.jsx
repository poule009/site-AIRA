import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import Paiement from './Paiement.jsx'
import svg05043cd1 from '../assets/svg/trait-en-vague-05043cd1.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import './AcompteDevis.css'
import { retourSur } from '../retour.js'

export default function AcompteDevis({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="acomptedevis__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="acomptedevis__section-1">
        <p className="acomptedevis__mon-espace-1">{"Mon espace"}</p>
        <div className="acomptedevis__espace-1" aria-hidden="true" />
        <h2 className="acomptedevis__regler-l-acompte-1">{"Régler"}<br />{"l’acompte."}</h2>
        <img className="acomptedevis__trait-en-vague-1" src={svg05043cd1} alt="" aria-hidden="true" />
        <div className="acomptedevis__espace-2" aria-hidden="true" />
        <div className="acomptedevis__espace-3" aria-hidden="true" />
        <p className="acomptedevis__100-000-fcfa-1">{"132 500 FCFA"}</p>
        <div className="acomptedevis__espace-4" aria-hidden="true" />
        <p className="acomptedevis__la-premiere-moitie-pour-dema-1">{"La première moitié, pour démarrer."}</p>
        <div className="acomptedevis__espace-5" aria-hidden="true" />
        <p className="acomptedevis__les-100-000-fcfa-restants-qu-1">{"Les 132 500 FCFA restants à la livraison."}</p>
      </div>
      <div className="acomptedevis__vague-de-section-1">
        <img className="acomptedevis__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="acomptedevis__section-2">
        <h2 className="acomptedevis__comment-payer-1">{"Comment payer ?"}</h2>
      </div>
      <div className="acomptedevis__paiement-1">
        <Paiement className="acomptedevis__paiement-acompte-1" libelleTest="Test : acompte reçu" onRecu={() => navigate('/mon-espace?etat=bento')} />
      </div>
    </main>
  )
}
