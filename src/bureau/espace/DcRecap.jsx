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
import './DcRecap.css'

export default function BureauEspDcRecap() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcrecap__racine">
        <div className="bureauespdcrecap__icone-aira-1">
          <div className="bureauespdcrecap__group-1">
            <img className="bureauespdcrecap__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcrecap__group-2">
              <img className="bureauespdcrecap__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcrecap__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcrecap__aira-1">{"AIRA"}</span>
        <p className="bureauespdcrecap__offres-1">{"Offres"}</p>
        <p className="bureauespdcrecap__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcrecap__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcrecap__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcrecap__cadre-1">
          <p className="bureauespdcrecap__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcrecap__section-1-1">
          <Link className="bureauespdcrecap__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcrecap__section-2-1">
          <h2 className="bureauespdcrecap__mes-decisions-1">{"Mes décisions."}</h2>
          <img className="bureauespdcrecap__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdcrecap__section-3-1">
          <div className="bureauespdcrecap__cadre-2">
            <div className="bureauespdcrecap__cadre-3">
              <h2 className="bureauespdcrecap__vos-2-decisions-1">{"Vos 2 décisions"}</h2>
              <div className="bureauespdcrecap__cadre-4">
                <p className="bureauespdcrecap__le-bouton-continuer-est-cach-1">{"Le bouton Continuer est caché."}</p>
                <p className="bureauespdcrecap__decision-approuve-1">{"Décision : approuvé"}</p>
                <Link className="bureauespdcrecap__cadre-5" to="/mon-espace/decisions/point-1">
                  <span className="bureauespdcrecap__modifier-1">{"Modifier"}</span>
                </Link>
              </div>
              <div className="bureauespdcrecap__cadre-6">
                <p className="bureauespdcrecap__la-date-choisie-se-voit-mal-1">{"La date choisie se voit mal."}</p>
                <p className="bureauespdcrecap__decision-reporte-1">{"Décision : reporté"}</p>
                <Link className="bureauespdcrecap__cadre-7" to="/mon-espace/decisions/point-2">
                  <span className="bureauespdcrecap__modifier-2">{"Modifier"}</span>
                </Link>
              </div>
              <p className="bureauespdcrecap__apres-l-envoi-un-changement--1">{"Après l’envoi, un changement devient une nouvelle demande."}</p>
              <Link className="bureauespdcrecap__cadre-8" to="/mon-espace/decisions/envoyees">
                <span className="bureauespdcrecap__envoyer-mes-decisions-1">{"Envoyer mes décisions"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
