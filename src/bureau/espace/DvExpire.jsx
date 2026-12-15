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
import './DvExpire.css'

export default function BureauEspDvExpire() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvexpire__racine">
        <div className="bureauespdvexpire__icone-aira-1">
          <div className="bureauespdvexpire__group-1">
            <img className="bureauespdvexpire__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvexpire__group-2">
              <img className="bureauespdvexpire__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvexpire__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvexpire__aira-1">{"AIRA"}</span>
        <p className="bureauespdvexpire__offres-1">{"Offres"}</p>
        <p className="bureauespdvexpire__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvexpire__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvexpire__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvexpire__cadre-1">
          <p className="bureauespdvexpire__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvexpire__section-1-1">
          <h2 className="bureauespdvexpire__devis-expire-1">{"Devis expiré."}</h2>
          <img className="bureauespdvexpire__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvexpire__section-2-1">
          <div className="bureauespdvexpire__cadre-2">
            <div className="bureauespdvexpire__cadre-3">
              <p className="bureauespdvexpire__demandez-un-devis-a-jour-rie-1">{"Demandez un devis à jour. Rien ne démarre sans votre accord."}</p>
              <Link className="bureauespdvexpire__cadre-4" to="/devis">
                <span className="bureauespdvexpire__demander-un-devis-a-jour-1">{"Demander un devis à jour"}</span>
              </Link>
              <Link className="bureauespdvexpire__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
