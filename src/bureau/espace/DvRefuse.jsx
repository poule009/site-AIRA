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
import './DvRefuse.css'

export default function BureauEspDvRefuse() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvrefuse__racine">
        <div className="bureauespdvrefuse__icone-aira-1">
          <div className="bureauespdvrefuse__group-1">
            <img className="bureauespdvrefuse__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvrefuse__group-2">
              <img className="bureauespdvrefuse__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuse__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvrefuse__aira-1">{"AIRA"}</span>
        <p className="bureauespdvrefuse__offres-1">{"Offres"}</p>
        <p className="bureauespdvrefuse__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvrefuse__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvrefuse__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvrefuse__cadre-1">
          <p className="bureauespdvrefuse__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvrefuse__section-1-1">
          <Link className="bureauespdvrefuse__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvrefuse__section-2-1">
          <h2 className="bureauespdvrefuse__devis-refuse-1">{"Devis refusé."}</h2>
          <img className="bureauespdvrefuse__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvrefuse__section-3-1">
          <div className="bureauespdvrefuse__cadre-2">
            <div className="bureauespdvrefuse__cadre-3">
              <p className="bureauespdvrefuse__rien-ne-demarre-1">{"Rien ne démarre."}</p>
              <Link className="bureauespdvrefuse__cadre-4" to="/">
                <span className="bureauespdvrefuse__retour-a-l-accueil-1">{"Retour à l’accueil"}</span>
              </Link>
              <Link className="bureauespdvrefuse__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
            <div className="bureauespdvrefuse__cadre-5">
              <p className="bureauespdvrefuse__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 49.28}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 17.6}}>{"FCFA"}</span></p>
              <p className="bureauespdvrefuse__6-ecrans-prix-ferme-mobile-1">{"6 écrans · prix ferme · Mobile"}</p>
              <div className="bureauespdvrefuse__cadre-6">
                <p className="bureauespdvrefuse__votre-numero-whatsapp-1">{"Votre numéro WhatsApp"}</p>
                <p className="bureauespdvrefuse__77-67-1">{"77 ••• •• 67"}</p>
                <Link className="bureauespdvrefuse__cadre-7" to="/mon-espace/devis/numero">
                  <span className="bureauespdvrefuse__modifier-le-numero-1">{"Modifier le numéro"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
