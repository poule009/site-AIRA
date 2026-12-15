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
import './ConnLienExpire.css'

export default function BureauEspConnLienExpire() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconnlienexpire__racine">
        <div className="bureauespconnlienexpire__icone-aira-1">
          <div className="bureauespconnlienexpire__group-1">
            <img className="bureauespconnlienexpire__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconnlienexpire__group-2">
              <img className="bureauespconnlienexpire__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconnlienexpire__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconnlienexpire__aira-1">{"AIRA"}</span>
        <p className="bureauespconnlienexpire__offres-1">{"Offres"}</p>
        <p className="bureauespconnlienexpire__travaux-1">{"Travaux"}</p>
        <p className="bureauespconnlienexpire__a-propos-1">{"À propos"}</p>
        <p className="bureauespconnlienexpire__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconnlienexpire__cadre-1">
          <p className="bureauespconnlienexpire__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconnlienexpire__section-1-1">
          <div className="bureauespconnlienexpire__cadre-2">
            <h2 className="bureauespconnlienexpire__lien-expire-1">{"Lien expiré."}</h2>
            <p className="bureauespconnlienexpire__recevez-un-code-pour-retrouv-1">{"Recevez un code pour retrouver votre projet."}</p>
            <div className="bureauespconnlienexpire__cadre-3">
              <Link className="bureauespconnlienexpire__cadre-4" to="/connexion">
                <span className="bureauespconnlienexpire__recevoir-un-code-1">{"Recevoir un code"}</span>
              </Link>
              <Link className="bureauespconnlienexpire__besoin-d-aide-1" to="/connexion/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
