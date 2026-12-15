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
import './DcBilan.css'

export default function BureauEspDcBilan() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcbilan__racine">
        <div className="bureauespdcbilan__icone-aira-1">
          <div className="bureauespdcbilan__group-1">
            <img className="bureauespdcbilan__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcbilan__group-2">
              <img className="bureauespdcbilan__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcbilan__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcbilan__aira-1">{"AIRA"}</span>
        <p className="bureauespdcbilan__offres-1">{"Offres"}</p>
        <p className="bureauespdcbilan__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcbilan__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcbilan__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcbilan__cadre-1">
          <p className="bureauespdcbilan__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcbilan__section-1-1">
          <Link className="bureauespdcbilan__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcbilan__section-2-1">
          <h2 className="bureauespdcbilan__votre-bilan-1">{"Votre bilan."}</h2>
          <img className="bureauespdcbilan__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <p className="bureauespdcbilan__apres-la-correction-1">{"Après la correction."}</p>
        </div>
        <div className="bureauespdcbilan__section-3-1">
          <div className="bureauespdcbilan__cadre-2">
            <div className="bureauespdcbilan__cadre-3">
              <p className="bureauespdcbilan__resolus-1">{"Résolus"}</p>
              <h2 className="bureauespdcbilan__1-1">{"1"}</h2>
            </div>
            <div className="bureauespdcbilan__cadre-4">
              <p className="bureauespdcbilan__reportes-1">{"Reportés"}</p>
              <h2 className="bureauespdcbilan__1-2">{"1"}</h2>
            </div>
            <div className="bureauespdcbilan__cadre-5">
              <p className="bureauespdcbilan__non-appliques-1">{"Non appliqués"}</p>
              <h2 className="bureauespdcbilan__0-1">{"0"}</h2>
            </div>
            <div className="bureauespdcbilan__cadre-6">
              <p className="bureauespdcbilan__encore-ouverts-1">{"Encore ouverts"}</p>
              <h2 className="bureauespdcbilan__0-2">{"0"}</h2>
            </div>
            <div className="bureauespdcbilan__cadre-7">
              <h2 className="bureauespdcbilan__ce-qu-il-reste-a-faire-1">{"Ce qu’il reste à faire"}</h2>
              <p className="bureauespdcbilan__revoir-le-point-reporte-la-d-1">{"Revoir le point reporté : la date choisie."}</p>
              <Link className="bureauespdcbilan__cadre-8" to="/mon-espace">
                <span className="bureauespdcbilan__retour-a-mon-projet-1">{"Retour à mon projet"}</span>
              </Link>
              <Link className="bureauespdcbilan__cadre-9" to="/mon-espace/decisions/bilan/partager">
                <span className="bureauespdcbilan__partager-le-bilan-1">{"Partager le bilan"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
