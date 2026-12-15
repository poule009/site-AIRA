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
import './ConnAide.css'

export default function BureauEspConnAide() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconnaide__racine">
        <div className="bureauespconnaide__icone-aira-1">
          <div className="bureauespconnaide__group-1">
            <img className="bureauespconnaide__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconnaide__group-2">
              <img className="bureauespconnaide__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconnaide__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconnaide__aira-1">{"AIRA"}</span>
        <p className="bureauespconnaide__offres-1">{"Offres"}</p>
        <p className="bureauespconnaide__travaux-1">{"Travaux"}</p>
        <p className="bureauespconnaide__a-propos-1">{"À propos"}</p>
        <p className="bureauespconnaide__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconnaide__cadre-1">
          <p className="bureauespconnaide__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconnaide__section-1-1">
          <div className="bureauespconnaide__cadre-2">
            <h2 className="bureauespconnaide__besoin-d-aide-1">{"Besoin d’aide ?"}</h2>
            <p className="bureauespconnaide__ecrivez-au-designer-sur-what-1">{"Écrivez au designer sur WhatsApp."}</p>
            <div className="bureauespconnaide__cadre-3">
              <Link className="bureauespconnaide__cadre-4" to="/connexion/whatsapp-ouvre">
                <span className="bureauespconnaide__ecrire-au-designer-sur-whats-1">{"Écrire au designer sur WhatsApp"}</span>
              </Link>
              <Link className="bureauespconnaide__fermer-1" to="/connexion">{"Fermer"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
