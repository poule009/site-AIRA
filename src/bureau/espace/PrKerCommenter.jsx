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
import './PrKerCommenter.css'

export default function BureauEspPrKerCommenter() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespprkercommenter__racine">
        <div className="bureauespprkercommenter__icone-aira-1">
          <div className="bureauespprkercommenter__group-1">
            <img className="bureauespprkercommenter__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespprkercommenter__group-2">
              <img className="bureauespprkercommenter__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespprkercommenter__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespprkercommenter__aira-1">{"AIRA"}</span>
        <p className="bureauespprkercommenter__offres-1">{"Offres"}</p>
        <p className="bureauespprkercommenter__travaux-1">{"Travaux"}</p>
        <p className="bureauespprkercommenter__a-propos-1">{"À propos"}</p>
        <p className="bureauespprkercommenter__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespprkercommenter__cadre-1">
          <p className="bureauespprkercommenter__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespprkercommenter__section-1-1">
          <Link className="bureauespprkercommenter__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespprkercommenter__section-2-1">
          <h2 className="bureauespprkercommenter__votre-prototype-1">{"Votre prototype."}</h2>
          <img className="bureauespprkercommenter__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespprkercommenter__section-3-1">
          <div className="bureauespprkercommenter__cadre-2">
            <div className="bureauespprkercommenter__cadre-3">
              <Link className="bureauespprkercommenter__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespprkercommenter__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespprkercommenter__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespprkercommenter__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespprkercommenter__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespprkercommenter__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespprkercommenter__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespprkercommenter__cadre-5">
              <h2 className="bureauespprkercommenter__votre-retouche-1">{"Votre retouche."}</h2>
              <p className="bureauespprkercommenter__ecran-1-accueil-1">{"Écran 1 · Accueil"}</p>
              <div className="bureauespprkercommenter__cadre-6">
                <textarea className="bureauespprkercommenter__exemple-le-bouton-est-trop-p-1" name="proto.retouche" aria-label="Exemple : le bouton est trop petit." placeholder="Exemple : le bouton est trop petit." defaultValue={lire("champ.proto.retouche", '')} onChange={(e) => ecrire("champ.proto.retouche", e.target.value)} />
              </div>
              <Link className="bureauespprkercommenter__cadre-7" to="/mon-espace/prototype/retouche-envoyee">
                <span className="bureauespprkercommenter__envoyer-la-retouche-1">{"Envoyer la retouche"}</span>
              </Link>
              <Link className="bureauespprkercommenter__cadre-8" to="/mon-espace/prototype">
                <span className="bureauespprkercommenter__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
