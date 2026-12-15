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
import './PrChambre.css'

export default function BureauEspPrChambre() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprchambre__racine">
        <div className="bureauespprchambre__icone-aira-1">
          <div className="bureauespprchambre__group-1">
            <img className="bureauespprchambre__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprchambre__group-2">
              <img className="bureauespprchambre__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprchambre__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprchambre__aira-1">{"AIRA"}</span>
        <p className="bureauespprchambre__offres-1">{"Offres"}</p>
        <p className="bureauespprchambre__travaux-1">{"Travaux"}</p>
        <p className="bureauespprchambre__a-propos-1">{"À propos"}</p>
        <p className="bureauespprchambre__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprchambre__cadre-1">
          <p className="bureauespprchambre__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprchambre__section-1-1">
          <Link className="bureauespprchambre__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprchambre__section-2-1">
          <h2 className="bureauespprchambre__votre-prototype-1">{"Votre prototype."}</h2>
          <img className="bureauespprchambre__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprchambre__section-3-1">
          <div className="bureauespprchambre__cadre-2">
            <div className="bureauespprchambre__cadre-3">
              <Link className="bureauespprchambre__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespprchambre__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespprchambre__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespprchambre__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespprchambre__une-chambre-pour-ralentir-1">{"Une chambre pour ralentir."}</h2>
              <Link className="bureauespprchambre__cadre-4" to="/mon-espace/prototype/deco">
                <span className="bureauespprchambre__voir-la-deco-1">{"Voir la déco"}</span>
              </Link>
              <p className="bureauespprchambre__lits-chevets-et-matieres-dou-1">{"Lits, chevets et matières douces pour créer un espace de repos."}</p>
            </div>
            <div className="bureauespprchambre__cadre-5">
              <p className="bureauespprchambre__ecran-3-chambre-1">{"Écran 3 · Chambre"}</p>
              <p className="bureauespprchambre__un-tour-de-retours-compris-1">{"Un tour de retours compris."}</p>
              <Link className="bureauespprchambre__cadre-6" to="/mon-espace/prototype/chambre/commenter">
                <span className="bureauespprchambre__commenter-cet-ecran-1">{"Commenter cet écran"}</span>
              </Link>
              <Link className="bureauespprchambre__cadre-7" to="/mon-espace/prototype/valider">
                <span className="bureauespprchambre__valider-les-maquettes-1">{"Valider les maquettes"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
