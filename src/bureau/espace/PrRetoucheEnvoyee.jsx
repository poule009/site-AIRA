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
import './PrRetoucheEnvoyee.css'

export default function BureauEspPrRetoucheEnvoyee() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprretoucheenvoyee__racine">
        <div className="bureauespprretoucheenvoyee__icone-aira-1">
          <div className="bureauespprretoucheenvoyee__group-1">
            <img className="bureauespprretoucheenvoyee__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprretoucheenvoyee__group-2">
              <img className="bureauespprretoucheenvoyee__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprretoucheenvoyee__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprretoucheenvoyee__aira-1">{"AIRA"}</span>
        <p className="bureauespprretoucheenvoyee__offres-1">{"Offres"}</p>
        <p className="bureauespprretoucheenvoyee__travaux-1">{"Travaux"}</p>
        <p className="bureauespprretoucheenvoyee__a-propos-1">{"À propos"}</p>
        <p className="bureauespprretoucheenvoyee__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprretoucheenvoyee__cadre-1">
          <p className="bureauespprretoucheenvoyee__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprretoucheenvoyee__section-1-1">
          <Link className="bureauespprretoucheenvoyee__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprretoucheenvoyee__section-2-1">
          <h2 className="bureauespprretoucheenvoyee__retouche-envoyee-1">{"Retouche envoyée."}</h2>
          <img className="bureauespprretoucheenvoyee__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprretoucheenvoyee__section-3-1">
          <div className="bureauespprretoucheenvoyee__cadre-2">
            <div className="bureauespprretoucheenvoyee__cadre-3">
              <p className="bureauespprretoucheenvoyee__elle-est-liee-a-l-ecran-accu-1">{"Elle est liée à l’écran Accueil."}</p>
              <Link className="bureauespprretoucheenvoyee__cadre-4" to="/mon-espace/prototype">
                <span className="bureauespprretoucheenvoyee__retour-au-prototype-1">{"Retour au prototype"}</span>
              </Link>
              <Link className="bureauespprretoucheenvoyee__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
