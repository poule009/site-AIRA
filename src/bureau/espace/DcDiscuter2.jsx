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
import './DcDiscuter2.css'

export default function BureauEspDcDiscuter2() {
  return (
    <Bureau hauteur={958}>
      <div className="bureauespdcdiscuter2__racine">
        <div className="bureauespdcdiscuter2__icone-aira-1">
          <div className="bureauespdcdiscuter2__group-1">
            <img className="bureauespdcdiscuter2__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcdiscuter2__group-2">
              <img className="bureauespdcdiscuter2__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcdiscuter2__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcdiscuter2__aira-1">{"AIRA"}</span>
        <p className="bureauespdcdiscuter2__offres-1">{"Offres"}</p>
        <p className="bureauespdcdiscuter2__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcdiscuter2__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcdiscuter2__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcdiscuter2__cadre-1">
          <p className="bureauespdcdiscuter2__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcdiscuter2__section-1-1">
          <Link className="bureauespdcdiscuter2__mon-projet-1" to="/mon-espace">{"‹ Mon projet"}</Link>
        </div>
        <div className="bureauespdcdiscuter2__section-2-1">
          <div className="bureauespdcdiscuter2__cadre-2">
            <div className="bureauespdcdiscuter2__cadre-3">
              <Link className="bureauespdcdiscuter2__ker-1" to="/mon-espace/prototype">{"Kër"}</Link>
              <Link className="bureauespdcdiscuter2__salon-1" to="/mon-espace/prototype/salon">{"Salon"}</Link>
              <Link className="bureauespdcdiscuter2__chambre-1" to="/mon-espace/prototype/chambre">{"Chambre"}</Link>
              <Link className="bureauespdcdiscuter2__deco-1" to="/mon-espace/prototype/deco">{"Déco"}</Link>
              <h2 className="bureauespdcdiscuter2__votre-maison-en-plus-beau-1">{"Votre maison, en plus beau."}</h2>
              <Link className="bureauespdcdiscuter2__cadre-4" to="/mon-espace/prototype/salon">
                <span className="bureauespdcdiscuter2__decouvrir-1">{"Découvrir"}</span>
              </Link>
            </div>
            <div className="bureauespdcdiscuter2__cadre-5">
              <p className="bureauespdcdiscuter2__point-2-sur-2-important-1">{"POINT 2 SUR 2 · IMPORTANT"}</p>
              <h2 className="bureauespdcdiscuter2__la-date-choisie-se-voit-mal-1">{"La date choisie se voit mal."}</h2>
              <p className="bureauespdcdiscuter2__on-la-distingue-peu-des-autr-1">{"On la distingue peu des autres dates."}</p>
              <div className="bureauespdcdiscuter2__cadre-6">
                <p className="bureauespdcdiscuter2__notre-recommandation-1">{"Notre recommandation"}</p>
                <p className="bureauespdcdiscuter2__marquer-la-date-choisie-avec-1">{"Marquer la date choisie avec un fond plus foncé."}</p>
              </div>
              <div className="bureauespdcdiscuter2__cadre-7">
                <h3 className="bureauespdcdiscuter2__votre-question-1">{"Votre question."}</h3>
                <p className="bureauespdcdiscuter2__la-reponse-arrivera-sur-what-1">{"La réponse arrivera sur WhatsApp."}</p>
                <div className="bureauespdcdiscuter2__cadre-8">
                  <textarea className="bureauespdcdiscuter2__exemple-peut-on-faire-autrem-1" name="decision2.question" aria-label="Exemple : peut-on faire autrement ?" placeholder="Exemple : peut-on faire autrement ?" defaultValue={lire("champ.decision2.question", '')} onChange={(e) => ecrire("champ.decision2.question", e.target.value)} />
                </div>
                <Link className="bureauespdcdiscuter2__cadre-9" to="/mon-espace/decisions/recapitulatif">
                  <span className="bureauespdcdiscuter2__envoyer-ma-question-1">{"Envoyer ma question"}</span>
                </Link>
                <Link className="bureauespdcdiscuter2__cadre-10" to="/mon-espace/decisions/point-2">
                  <span className="bureauespdcdiscuter2__annuler-1">{"Annuler"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
