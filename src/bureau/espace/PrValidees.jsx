import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgaaad481c from '../../assets/svg/trace-aaad481c.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './PrValidees.css'

export default function BureauEspPrValidees() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprvalidees__racine">
        <div className="bureauespprvalidees__icone-aira-1">
          <div className="bureauespprvalidees__group-1">
            <img className="bureauespprvalidees__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprvalidees__group-2">
              <img className="bureauespprvalidees__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprvalidees__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprvalidees__aira-1">{"AIRA"}</span>
        <p className="bureauespprvalidees__offres-1">{"Offres"}</p>
        <p className="bureauespprvalidees__travaux-1">{"Travaux"}</p>
        <p className="bureauespprvalidees__a-propos-1">{"À propos"}</p>
        <p className="bureauespprvalidees__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprvalidees__cadre-1">
          <p className="bureauespprvalidees__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprvalidees__section-1-1">
          <Link className="bureauespprvalidees__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprvalidees__section-2-1">
          <h2 className="bureauespprvalidees__maquettes-validees-1">{"Maquettes validées."}</h2>
          <img className="bureauespprvalidees__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprvalidees__section-3-1">
          <div className="bureauespprvalidees__cadre-2">
            <div className="bureauespprvalidees__cadre-3">
              <p className="bureauespprvalidees__vous-gardez-le-prototype-dan-1">{"Vous gardez le prototype dans Mon espace."}</p>
              <Link className="bureauespprvalidees__cadre-4" to="/mon-espace">
                <span className="bureauespprvalidees__retour-a-mon-projet-1">{"Retour à mon projet"}</span>
              </Link>
              <Link className="bureauespprvalidees__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
