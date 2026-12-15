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
import './DvReportee.css'

export default function BureauEspDvReportee() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvreportee__racine">
        <div className="bureauespdvreportee__icone-aira-1">
          <div className="bureauespdvreportee__group-1">
            <img className="bureauespdvreportee__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvreportee__group-2">
              <img className="bureauespdvreportee__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvreportee__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvreportee__aira-1">{"AIRA"}</span>
        <p className="bureauespdvreportee__offres-1">{"Offres"}</p>
        <p className="bureauespdvreportee__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvreportee__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvreportee__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvreportee__cadre-1">
          <p className="bureauespdvreportee__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvreportee__section-1-1">
          <Link className="bureauespdvreportee__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvreportee__section-2-1">
          <h2 className="bureauespdvreportee__reponse-reportee-1">{"Réponse reportée."}</h2>
          <img className="bureauespdvreportee__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvreportee__section-3-1">
          <div className="bureauespdvreportee__cadre-2">
            <div className="bureauespdvreportee__cadre-3">
              <p className="bureauespdvreportee__votre-devis-vous-attend-dans-1">{"Votre devis vous attend dans Mon espace."}</p>
              <Link className="bureauespdvreportee__cadre-4" to="/mon-espace">
                <span className="bureauespdvreportee__retour-a-mon-projet-1">{"Retour à mon projet"}</span>
              </Link>
              <Link className="bureauespdvreportee__besoin-d-aide-1" to="/aide">{"Besoin d’aide ?"}</Link>
            </div>
            <div className="bureauespdvreportee__cadre-5">
              <p className="bureauespdvreportee__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 49.28}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 17.6}}>{"FCFA"}</span></p>
              <p className="bureauespdvreportee__6-ecrans-prix-ferme-mobile-1">{"6 écrans · prix ferme · Mobile"}</p>
              <div className="bureauespdvreportee__cadre-6">
                <p className="bureauespdvreportee__votre-numero-whatsapp-1">{"Votre numéro WhatsApp"}</p>
                <p className="bureauespdvreportee__77-67-1">{"77 ••• •• 67"}</p>
                <Link className="bureauespdvreportee__cadre-7" to="/mon-espace/devis/numero">
                  <span className="bureauespdvreportee__modifier-le-numero-1">{"Modifier le numéro"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
