import { Link } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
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
import './DcDiscuter1.css'

export default function BureauEspDcDiscuter1() {
  return (
    <Bureau hauteur={958}>
      <div className="bureauespdcdiscuter1__racine">
        <div className="bureauespdcdiscuter1__icone-aira-1">
          <div className="bureauespdcdiscuter1__group-1">
            <img className="bureauespdcdiscuter1__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcdiscuter1__group-2">
              <img className="bureauespdcdiscuter1__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter1__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcdiscuter1__aira-1">{"AIRA"}</span>
        <p className="bureauespdcdiscuter1__offres-1">{"Offres"}</p>
        <p className="bureauespdcdiscuter1__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcdiscuter1__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcdiscuter1__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcdiscuter1__cadre-1">
          <p className="bureauespdcdiscuter1__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcdiscuter1__section-1-1">
          <Link className="bureauespdcdiscuter1__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcdiscuter1__section-2-1">
          <div className="bureauespdcdiscuter1__cadre-2">
            <div className="bureauespdcdiscuter1__cadre-3">
              <Link className="bureauespdcdiscuter1__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespdcdiscuter1__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespdcdiscuter1__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespdcdiscuter1__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespdcdiscuter1__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespdcdiscuter1__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespdcdiscuter1__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespdcdiscuter1__cadre-5">
              <p className="bureauespdcdiscuter1__point-1-sur-2-bloquant-1">{"POINT 1 SUR 2 · BLOQUANT"}</p>
              <h2 className="bureauespdcdiscuter1__le-bouton-continuer-est-cach-1">{"Le bouton Continuer est caché."}</h2>
              <p className="bureauespdcdiscuter1__le-clavier-le-couvre-pendant-1">{"Le clavier le couvre pendant la saisie."}</p>
              <div className="bureauespdcdiscuter1__cadre-6">
                <p className="bureauespdcdiscuter1__notre-recommandation-1">{"Notre recommandation"}</p>
                <p className="bureauespdcdiscuter1__garder-le-bouton-visible-au--1">{"Garder le bouton visible au-dessus du clavier."}</p>
              </div>
              <div className="bureauespdcdiscuter1__cadre-7">
                <h3 className="bureauespdcdiscuter1__votre-question-1">{"Votre question."}</h3>
                <p className="bureauespdcdiscuter1__la-reponse-arrivera-sur-what-1">{"La réponse arrivera sur WhatsApp."}</p>
                <div className="bureauespdcdiscuter1__cadre-8">
                  <textarea className="bureauespdcdiscuter1__exemple-peut-on-faire-autrem-1" name="decision1.question" aria-label="Exemple : peut-on faire autrement ?" placeholder="Exemple : peut-on faire autrement ?" defaultValue={lire("champ.decision1.question", '')} onChange={(e) => ecrire("champ.decision1.question", e.target.value)} />
                </div>
                <Link className="bureauespdcdiscuter1__cadre-9" to="/mon-espace/decisions/point-2">
                  <span className="bureauespdcdiscuter1__envoyer-ma-question-1">{"Envoyer ma question"}</span>
                </Link>
                <Link className="bureauespdcdiscuter1__cadre-10" to="/mon-espace/decisions/point-1">
                  <span className="bureauespdcdiscuter1__annuler-1">{"Annuler"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
