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
import './PrSalon.css'

export default function BureauEspPrSalon() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprsalon__racine">
        <div className="bureauespprsalon__icone-aira-1">
          <div className="bureauespprsalon__group-1">
            <img className="bureauespprsalon__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprsalon__group-2">
              <img className="bureauespprsalon__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprsalon__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprsalon__aira-1">{"AIRA"}</span>
        <p className="bureauespprsalon__offres-1">{"Offres"}</p>
        <p className="bureauespprsalon__travaux-1">{"Travaux"}</p>
        <p className="bureauespprsalon__a-propos-1">{"À propos"}</p>
        <p className="bureauespprsalon__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprsalon__cadre-1">
          <p className="bureauespprsalon__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprsalon__section-1-1">
          <Link className="bureauespprsalon__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprsalon__section-2-1">
          <h2 className="bureauespprsalon__votre-prototype-1">{"Votre prototype."}</h2>
          <img className="bureauespprsalon__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprsalon__section-3-1">
          <div className="bureauespprsalon__cadre-2">
            <div className="bureauespprsalon__cadre-3">
              <Link className="bureauespprsalon__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespprsalon__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespprsalon__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespprsalon__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespprsalon__un-salon-ou-se-retrouver-1">{"Un salon où se retrouver."}</h2>
              <Link className="bureauespprsalon__cadre-4" to="/mon-espace/prototype/chambre">
                <span className="bureauespprsalon__voir-la-chambre-1">{"Voir la chambre"}</span>
              </Link>
              <p className="bureauespprsalon__fauteuils-canapes-et-tables--1">{"Fauteuils, canapés et tables basses pour aménager votre pièce de vie."}</p>
            </div>
            <div className="bureauespprsalon__cadre-5">
              <p className="bureauespprsalon__ecran-2-salon-1">{"Écran 2 · Salon"}</p>
              <p className="bureauespprsalon__un-tour-de-retours-compris-1">{"Un tour de retours compris."}</p>
              <Link className="bureauespprsalon__cadre-6" to="/mon-espace/prototype/salon/commenter">
                <span className="bureauespprsalon__commenter-cet-ecran-1">{"Commenter cet écran"}</span>
              </Link>
              <Link className="bureauespprsalon__cadre-7" to="/mon-espace/prototype/valider">
                <span className="bureauespprsalon__valider-les-maquettes-1">{"Valider les maquettes"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
