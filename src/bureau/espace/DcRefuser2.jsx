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
import './DcRefuser2.css'

export default function BureauEspDcRefuser2() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcrefuser2__racine">
        <div className="bureauespdcrefuser2__icone-aira-1">
          <div className="bureauespdcrefuser2__group-1">
            <img className="bureauespdcrefuser2__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcrefuser2__group-2">
              <img className="bureauespdcrefuser2__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcrefuser2__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcrefuser2__aira-1">{"AIRA"}</span>
        <p className="bureauespdcrefuser2__offres-1">{"Offres"}</p>
        <p className="bureauespdcrefuser2__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcrefuser2__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcrefuser2__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcrefuser2__cadre-1">
          <p className="bureauespdcrefuser2__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcrefuser2__section-1-1">
          <Link className="bureauespdcrefuser2__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcrefuser2__section-2-1">
          <div className="bureauespdcrefuser2__cadre-2">
            <div className="bureauespdcrefuser2__cadre-3">
              <Link className="bureauespdcrefuser2__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespdcrefuser2__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespdcrefuser2__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespdcrefuser2__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespdcrefuser2__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespdcrefuser2__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespdcrefuser2__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespdcrefuser2__cadre-5">
              <p className="bureauespdcrefuser2__point-2-sur-2-important-1">{"POINT 2 SUR 2 · IMPORTANT"}</p>
              <h2 className="bureauespdcrefuser2__la-date-choisie-se-voit-mal-1">{"La date choisie se voit mal."}</h2>
              <p className="bureauespdcrefuser2__on-la-distingue-peu-des-autr-1">{"On la distingue peu des autres dates."}</p>
              <div className="bureauespdcrefuser2__cadre-6">
                <p className="bureauespdcrefuser2__notre-recommandation-1">{"Notre recommandation"}</p>
                <p className="bureauespdcrefuser2__marquer-la-date-choisie-avec-1">{"Marquer la date choisie avec un fond plus foncé."}</p>
              </div>
              <div className="bureauespdcrefuser2__cadre-7">
                <h3 className="bureauespdcrefuser2__ne-pas-appliquer-1">{"Ne pas appliquer ?"}</h3>
                <p className="bureauespdcrefuser2__risque-des-personnes-peuvent-1">{"Risque : des personnes peuvent choisir la mauvaise date. Vous pouvez encore changer d’avis avant l’envoi."}</p>
                <Link className="bureauespdcrefuser2__cadre-8" to="/mon-espace/decisions/recapitulatif">
                  <span className="bureauespdcrefuser2__confirmer-mon-choix-1">{"Confirmer mon choix"}</span>
                </Link>
                <Link className="bureauespdcrefuser2__cadre-9" to="/mon-espace/decisions/point-2">
                  <span className="bureauespdcrefuser2__annuler-1">{"Annuler"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
