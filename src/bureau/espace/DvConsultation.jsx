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
import './DvConsultation.css'

export default function BureauEspDvConsultation() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvconsultation__racine">
        <div className="bureauespdvconsultation__icone-aira-1">
          <div className="bureauespdvconsultation__group-1">
            <img className="bureauespdvconsultation__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvconsultation__group-2">
              <img className="bureauespdvconsultation__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvconsultation__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvconsultation__aira-1">{"AIRA"}</span>
        <p className="bureauespdvconsultation__offres-1">{"Offres"}</p>
        <p className="bureauespdvconsultation__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvconsultation__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvconsultation__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvconsultation__cadre-1">
          <p className="bureauespdvconsultation__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvconsultation__section-1-1">
          <Link className="bureauespdvconsultation__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvconsultation__section-2-1">
          <h2 className="bureauespdvconsultation__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvconsultation__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvconsultation__section-3-1">
          <div className="bureauespdvconsultation__cadre-2">
            <div className="bureauespdvconsultation__cadre-3">
              <h2 className="bureauespdvconsultation__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvconsultation__cadre-4">
                <p className="bureauespdvconsultation__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvconsultation__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-5">
                <p className="bureauespdvconsultation__version-1">{"Version"}</p>
                <p className="bureauespdvconsultation__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-6">
                <p className="bureauespdvconsultation__tests-1">{"Tests"}</p>
                <p className="bureauespdvconsultation__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-7">
                <p className="bureauespdvconsultation__delai-1">{"Délai"}</p>
                <p className="bureauespdvconsultation__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-8">
                <p className="bureauespdvconsultation__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvconsultation__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-9">
                <p className="bureauespdvconsultation__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvconsultation__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvconsultation__cadre-10">
                <p className="bureauespdvconsultation__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvconsultation__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvconsultation__cadre-11">
              <p className="bureauespdvconsultation__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 56.32}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 19.36}}>{"FCFA"}</span></p>
              <Link className="bureauespdvconsultation__cadre-12" to="/mon-espace">
                <span className="bureauespdvconsultation__retour-a-mon-espace-1">{"Retour à mon espace"}</span>
              </Link>
              <div className="bureauespdvconsultation__cadre-13">
                <p className="bureauespdvconsultation__accepte-1">{"Accepté"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
