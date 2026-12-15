import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './DcFiche1.css'

export default function BureauEspDcFiche1() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcfiche1__racine">
        <div className="bureauespdcfiche1__icone-aira-1">
          <div className="bureauespdcfiche1__group-1">
            <img className="bureauespdcfiche1__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcfiche1__group-2">
              <img className="bureauespdcfiche1__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcfiche1__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcfiche1__aira-1">{"AIRA"}</span>
        <p className="bureauespdcfiche1__offres-1">{"Offres"}</p>
        <p className="bureauespdcfiche1__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcfiche1__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcfiche1__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcfiche1__cadre-1">
          <p className="bureauespdcfiche1__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcfiche1__section-1-1">
          <Link className="bureauespdcfiche1__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcfiche1__section-2-1">
          <div className="bureauespdcfiche1__cadre-2">
            <div className="bureauespdcfiche1__cadre-3">
              <Link className="bureauespdcfiche1__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespdcfiche1__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespdcfiche1__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespdcfiche1__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespdcfiche1__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespdcfiche1__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespdcfiche1__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespdcfiche1__cadre-5">
              <p className="bureauespdcfiche1__point-1-sur-2-bloquant-1">{"POINT 1 SUR 2 · BLOQUANT"}</p>
              <h2 className="bureauespdcfiche1__le-bouton-continuer-est-cach-1">{"Le bouton Continuer est caché."}</h2>
              <p className="bureauespdcfiche1__le-clavier-le-couvre-pendant-1">{"Le clavier le couvre pendant la saisie."}</p>
              <div className="bureauespdcfiche1__cadre-6">
                <p className="bureauespdcfiche1__notre-recommandation-1">{"Notre recommandation"}</p>
                <p className="bureauespdcfiche1__garder-le-bouton-visible-au--1">{"Garder le bouton visible au-dessus du clavier."}</p>
              </div>
              <Link className="bureauespdcfiche1__cadre-7" to="/mon-espace/decisions/point-2">
                <span className="bureauespdcfiche1__approuver-1">{"Approuver"}</span>
              </Link>
              <Link className="bureauespdcfiche1__cadre-8" to="/mon-espace/decisions/point-1/discuter">
                <span className="bureauespdcfiche1__discuter-1">{"Discuter"}</span>
              </Link>
              <Link className="bureauespdcfiche1__cadre-9" to="/mon-espace/decisions/point-2">
                <span className="bureauespdcfiche1__reporter-1">{"Reporter"}</span>
              </Link>
              <Link className="bureauespdcfiche1__cadre-10" to="/mon-espace/decisions/point-1/refuser">
                <span className="bureauespdcfiche1__ne-pas-appliquer-1">{"Ne pas appliquer"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
