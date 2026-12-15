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
import './DvAccepte.css'

export default function BureauEspDvAccepte() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvaccepte__racine">
        <div className="bureauespdvaccepte__icone-aira-1">
          <div className="bureauespdvaccepte__group-1">
            <img className="bureauespdvaccepte__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvaccepte__group-2">
              <img className="bureauespdvaccepte__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvaccepte__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvaccepte__aira-1">{"AIRA"}</span>
        <p className="bureauespdvaccepte__offres-1">{"Offres"}</p>
        <p className="bureauespdvaccepte__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvaccepte__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvaccepte__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvaccepte__cadre-1">
          <p className="bureauespdvaccepte__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvaccepte__section-1-1">
          <h2 className="bureauespdvaccepte__devis-accepte-1">{"Devis accepté."}</h2>
          <img className="bureauespdvaccepte__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvaccepte__section-2-1">
          <div className="bureauespdvaccepte__cadre-2">
            <div className="bureauespdvaccepte__cadre-3">
              <div className="bureauespdvaccepte__cadre-4">
                <p className="bureauespdvaccepte__accepte-1">{"Accepté"}</p>
              </div>
              <p className="bureauespdvaccepte__il-reste-le-paiement-par-wav-1">{"Il reste le paiement par Wave ou Orange Money. Ses conditions sont à confirmer."}</p>
              <Link className="bureauespdvaccepte__payer-l-acompte-1" to="/mon-espace/etat/acompte/payer">
                <span className="bureauespdvaccepte__payer-l-acompte-2">{"Payer l’acompte"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
