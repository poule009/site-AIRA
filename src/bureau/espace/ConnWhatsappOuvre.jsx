import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './ConnWhatsappOuvre.css'

export default function BureauEspConnWhatsappOuvre() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconnwhatsappouvre__racine">
        <div className="bureauespconnwhatsappouvre__icone-aira-1">
          <div className="bureauespconnwhatsappouvre__group-1">
            <img className="bureauespconnwhatsappouvre__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconnwhatsappouvre__group-2">
              <img className="bureauespconnwhatsappouvre__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsappouvre__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconnwhatsappouvre__aira-1">{"AIRA"}</span>
        <p className="bureauespconnwhatsappouvre__offres-1">{"Offres"}</p>
        <p className="bureauespconnwhatsappouvre__travaux-1">{"Travaux"}</p>
        <p className="bureauespconnwhatsappouvre__a-propos-1">{"À propos"}</p>
        <p className="bureauespconnwhatsappouvre__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconnwhatsappouvre__cadre-1">
          <p className="bureauespconnwhatsappouvre__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconnwhatsappouvre__section-1-1">
          <div className="bureauespconnwhatsappouvre__cadre-2">
            <h2 className="bureauespconnwhatsappouvre__whatsapp-s-ouvre-ici-1">{"WhatsApp s’ouvre ici."}</h2>
            <div className="bureauespconnwhatsappouvre__cadre-3">
              <Link className="bureauespconnwhatsappouvre__cadre-4" to="/connexion/aide">
                <span className="bureauespconnwhatsappouvre__revenir-a-l-ecran-precedent-1">{"Revenir à l’écran précédent"}</span>
              </Link>
              <Link className="bureauespconnwhatsappouvre__besoin-d-aide-1" to="/connexion/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
