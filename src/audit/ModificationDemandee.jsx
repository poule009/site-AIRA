import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import svgbfdfd036 from '../assets/svg/icone-bfdfd036.svg'
import './ModificationDemandee.css'
import { retourSur } from '../retour.js'

export default function ModificationDemandee({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="modificationdemandee__racine">
      <HeaderAudit onRetour={undefined} onMenu={onMenu} />
      <div className="modificationdemandee__section-1">
        <div className="modificationdemandee__coche-1">
          <img className="modificationdemandee__icone-1" src={svgbfdfd036} alt="" aria-hidden="true" />
        </div>
        <div className="modificationdemandee__espace-1" aria-hidden="true" />
        <h2 className="modificationdemandee__modification-demandee-1">{"Modification"}<br />{"demandée."}</h2>
        <img className="modificationdemandee__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="modificationdemandee__espace-2" aria-hidden="true" />
        <p className="modificationdemandee__nous-vous-repondons-par-what-1">{"Nous vous répondons par WhatsApp ou par e-mail, selon votre choix."}</p>
        <div className="modificationdemandee__espace-3" aria-hidden="true" />
        <p className="modificationdemandee__rien-ne-commence-sans-votre--1">{"Rien ne commence sans votre accord."}</p>
        <div className="modificationdemandee__espace-4" aria-hidden="true" />
        <Bouton className="modificationdemandee__bouton-revenir-au-devis-1" onClick={() => navigate('/audit/devis')}>{"Revenir au devis"}</Bouton>
      </div>
    </main>
  )
}
