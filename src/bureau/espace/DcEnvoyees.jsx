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
import './DcEnvoyees.css'

export default function BureauEspDcEnvoyees() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcenvoyees__racine">
        <div className="bureauespdcenvoyees__icone-aira-1">
          <div className="bureauespdcenvoyees__group-1">
            <img className="bureauespdcenvoyees__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcenvoyees__group-2">
              <img className="bureauespdcenvoyees__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcenvoyees__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcenvoyees__aira-1">{"AIRA"}</span>
        <p className="bureauespdcenvoyees__offres-1">{"Offres"}</p>
        <p className="bureauespdcenvoyees__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcenvoyees__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcenvoyees__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcenvoyees__cadre-1">
          <p className="bureauespdcenvoyees__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcenvoyees__section-1-1">
          <Link className="bureauespdcenvoyees__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcenvoyees__section-2-1">
          <h2 className="bureauespdcenvoyees__decisions-envoyees-1">{"Décisions envoyées."}</h2>
          <img className="bureauespdcenvoyees__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdcenvoyees__section-3-1">
          <div className="bureauespdcenvoyees__cadre-2">
            <div className="bureauespdcenvoyees__cadre-3">
              <p className="bureauespdcenvoyees__la-correction-peut-commencer-1">{"La correction peut commencer."}</p>
              <h2 className="bureauespdcenvoyees__et-maintenant-1">{"Et maintenant ?"}</h2>
              <div className="bureauespdcenvoyees__cadre-4">
                <div className="bureauespdcenvoyees__cadre-5" />
              </div>
              <div className="bureauespdcenvoyees__cadre-6" />
              <div className="bureauespdcenvoyees__cadre-7" />
              <div className="bureauespdcenvoyees__cadre-8" />
              <div className="bureauespdcenvoyees__cadre-9" />
              <p className="bureauespdcenvoyees__decisions-envoyees-2">{"DÉCISIONS ENVOYÉES"}</p>
              <p className="bureauespdcenvoyees__correction-1">{"CORRECTION"}</p>
              <p className="bureauespdcenvoyees__votre-bilan-1">{"VOTRE BILAN"}</p>
              <Link className="bureauespdcenvoyees__cadre-10" to="/mon-espace/decisions/bilan">
                <span className="bureauespdcenvoyees__voir-un-exemple-de-bilan-1">{"Voir un exemple de bilan"}</span>
              </Link>
              <Link className="bureauespdcenvoyees__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
