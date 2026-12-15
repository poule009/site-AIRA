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
import './DvReporter.css'

export default function BureauEspDvReporter() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvreporter__racine">
        <div className="bureauespdvreporter__icone-aira-1">
          <div className="bureauespdvreporter__group-1">
            <img className="bureauespdvreporter__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvreporter__group-2">
              <img className="bureauespdvreporter__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvreporter__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvreporter__aira-1">{"AIRA"}</span>
        <p className="bureauespdvreporter__offres-1">{"Offres"}</p>
        <p className="bureauespdvreporter__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvreporter__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvreporter__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvreporter__cadre-1">
          <p className="bureauespdvreporter__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvreporter__section-1-1">
          <Link className="bureauespdvreporter__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvreporter__section-2-1">
          <h2 className="bureauespdvreporter__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvreporter__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvreporter__section-3-1">
          <div className="bureauespdvreporter__cadre-2">
            <div className="bureauespdvreporter__cadre-3">
              <h2 className="bureauespdvreporter__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvreporter__cadre-4">
                <p className="bureauespdvreporter__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvreporter__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-5">
                <p className="bureauespdvreporter__version-1">{"Version"}</p>
                <p className="bureauespdvreporter__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-6">
                <p className="bureauespdvreporter__tests-1">{"Tests"}</p>
                <p className="bureauespdvreporter__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-7">
                <p className="bureauespdvreporter__delai-1">{"Délai"}</p>
                <p className="bureauespdvreporter__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-8">
                <p className="bureauespdvreporter__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvreporter__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-9">
                <p className="bureauespdvreporter__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvreporter__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvreporter__cadre-10">
                <p className="bureauespdvreporter__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvreporter__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvreporter__cadre-11">
              <h2 className="bureauespdvreporter__repondre-plus-tard-1">{"Répondre plus tard ?"}</h2>
              <p className="bureauespdvreporter__rien-ne-demarre-sans-votre-a-1">{"Rien ne démarre sans votre accord. Votre devis reste dans Mon espace."}</p>
              <Link className="bureauespdvreporter__cadre-12" to="/mon-espace/devis/reportee">
                <span className="bureauespdvreporter__reporter-ma-reponse-1">{"Reporter ma réponse"}</span>
              </Link>
              <Link className="bureauespdvreporter__cadre-13" to="/mon-espace/devis">
                <span className="bureauespdvreporter__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
