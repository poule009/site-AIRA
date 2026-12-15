import { Link } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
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
import './PrValider.css'

export default function BureauEspPrValider() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprvalider__racine">
        <div className="bureauespprvalider__icone-aira-1">
          <div className="bureauespprvalider__group-1">
            <img className="bureauespprvalider__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprvalider__group-2">
              <img className="bureauespprvalider__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprvalider__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprvalider__aira-1">{"AIRA"}</span>
        <p className="bureauespprvalider__offres-1">{"Offres"}</p>
        <p className="bureauespprvalider__travaux-1">{"Travaux"}</p>
        <p className="bureauespprvalider__a-propos-1">{"À propos"}</p>
        <p className="bureauespprvalider__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprvalider__cadre-1">
          <p className="bureauespprvalider__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprvalider__section-1-1">
          <Link className="bureauespprvalider__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprvalider__section-2-1">
          <h2 className="bureauespprvalider__votre-prototype-1">{"Votre prototype."}</h2>
          <img className="bureauespprvalider__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprvalider__section-3-1">
          <div className="bureauespprvalider__cadre-2">
            <div className="bureauespprvalider__cadre-3">
              <Link className="bureauespprvalider__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespprvalider__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespprvalider__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespprvalider__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespprvalider__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespprvalider__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespprvalider__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespprvalider__cadre-5">
              <h2 className="bureauespprvalider__valider-les-maquettes-1">{"Valider les maquettes ?"}</h2>
              <p className="bureauespprvalider__vous-confirmez-qu-elles-vous-1">{"Vous confirmez qu’elles vous conviennent. Un écran ajouté ensuite fera l’objet d’un nouveau devis."}</p>
              <Link className="bureauespprvalider__cadre-6" to="/mon-espace/prototype/validees" onClick={() => { ecrire("etat", "solde") }}>
                <span className="bureauespprvalider__valider-1">{"Valider"}</span>
              </Link>
              <Link className="bureauespprvalider__cadre-7" to="/mon-espace/prototype">
                <span className="bureauespprvalider__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
