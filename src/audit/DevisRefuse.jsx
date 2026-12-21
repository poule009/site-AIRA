import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg2a9cdaf7 from '../assets/svg/icone-2a9cdaf7.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './DevisRefuse.css'
import { retourSur } from '../retour.js'

export default function DevisRefuse({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="devisrefuse__racine">
      <HeaderAudit onRetour={undefined} onMenu={onMenu} />
      <div className="devisrefuse__section-1">
        <div className="devisrefuse__croix-1">
          <img className="devisrefuse__icone-1" src={svg2a9cdaf7} alt="" aria-hidden="true" />
        </div>
        <div className="devisrefuse__espace-1" aria-hidden="true" />
        <h2 className="devisrefuse__devis-refuse-1">{"Devis"}<br />{"refusé."}</h2>
        <img className="devisrefuse__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="devisrefuse__espace-2" aria-hidden="true" />
        <p className="devisrefuse__rien-ne-commence-sans-votre--1">{"Rien ne commence sans votre accord."}</p>
        <div className="devisrefuse__espace-3" aria-hidden="true" />
        <p className="devisrefuse__vous-n-avez-rien-a-payer-1">{"Vous n’avez rien à payer."}</p>
        <div className="devisrefuse__espace-4" aria-hidden="true" />
        <Bouton className="devisrefuse__bouton-revenir-au-devis-1" onClick={() => navigate('/audit/devis')}>{"Revenir au devis"}</Bouton>
        <div className="devisrefuse__espace-5" aria-hidden="true" />
        <button className="devisrefuse__lien-retour-a-l-offre-1" type="button" onClick={() => navigate("/audit")}>
          <p className="devisrefuse__retour-a-l-offre-1">{"Retour à l’offre"}</p>
        </button>
      </div>
    </main>
  )
}
