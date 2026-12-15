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
import './DvMonDevis.css'

export default function BureauEspDvMonDevis() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvmondevis__racine">
        <div className="bureauespdvmondevis__icone-aira-1">
          <div className="bureauespdvmondevis__group-1">
            <img className="bureauespdvmondevis__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvmondevis__group-2">
              <img className="bureauespdvmondevis__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvmondevis__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvmondevis__aira-1">{"AIRA"}</span>
        <p className="bureauespdvmondevis__offres-1">{"Offres"}</p>
        <p className="bureauespdvmondevis__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvmondevis__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvmondevis__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvmondevis__cadre-1">
          <p className="bureauespdvmondevis__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvmondevis__section-1-1">
          <Link className="bureauespdvmondevis__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvmondevis__section-2-1">
          <h2 className="bureauespdvmondevis__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvmondevis__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvmondevis__section-3-1">
          <div className="bureauespdvmondevis__cadre-2">
            <div className="bureauespdvmondevis__cadre-3">
              <h2 className="bureauespdvmondevis__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvmondevis__cadre-4">
                <p className="bureauespdvmondevis__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvmondevis__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-5">
                <p className="bureauespdvmondevis__version-1">{"Version"}</p>
                <p className="bureauespdvmondevis__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-6">
                <p className="bureauespdvmondevis__tests-1">{"Tests"}</p>
                <p className="bureauespdvmondevis__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-7">
                <p className="bureauespdvmondevis__delai-1">{"Délai"}</p>
                <p className="bureauespdvmondevis__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-8">
                <p className="bureauespdvmondevis__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvmondevis__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-9">
                <p className="bureauespdvmondevis__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvmondevis__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmondevis__cadre-10">
                <p className="bureauespdvmondevis__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvmondevis__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvmondevis__cadre-11">
              <p className="bureauespdvmondevis__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 56.32}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 19.36}}>{"FCFA"}</span></p>
              <p className="bureauespdvmondevis__prix-ferme-1">{"Prix ferme"}</p>
              <Link className="bureauespdvmondevis__cadre-12" to="/mon-espace/devis/code">
                <span className="bureauespdvmondevis__accepter-le-devis-1">{"Accepter le devis"}</span>
              </Link>
              <Link className="bureauespdvmondevis__cadre-13" to="/mon-espace/devis/modifier">
                <span className="bureauespdvmondevis__modifier-1">{"Modifier"}</span>
              </Link>
              <Link className="bureauespdvmondevis__cadre-14" to="/mon-espace/devis/reporter">
                <span className="bureauespdvmondevis__reporter-1">{"Reporter"}</span>
              </Link>
              <Link className="bureauespdvmondevis__cadre-15" to="/mon-espace/devis/refuser">
                <span className="bureauespdvmondevis__refuser-1">{"Refuser"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
