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
import './DvModifier.css'

export default function BureauEspDvModifier() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvmodifier__racine">
        <div className="bureauespdvmodifier__icone-aira-1">
          <div className="bureauespdvmodifier__group-1">
            <img className="bureauespdvmodifier__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvmodifier__group-2">
              <img className="bureauespdvmodifier__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvmodifier__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvmodifier__aira-1">{"AIRA"}</span>
        <p className="bureauespdvmodifier__offres-1">{"Offres"}</p>
        <p className="bureauespdvmodifier__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvmodifier__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvmodifier__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvmodifier__cadre-1">
          <p className="bureauespdvmodifier__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvmodifier__section-1-1">
          <Link className="bureauespdvmodifier__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvmodifier__section-2-1">
          <h2 className="bureauespdvmodifier__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvmodifier__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvmodifier__section-3-1">
          <div className="bureauespdvmodifier__cadre-2">
            <div className="bureauespdvmodifier__cadre-3">
              <h2 className="bureauespdvmodifier__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvmodifier__cadre-4">
                <p className="bureauespdvmodifier__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvmodifier__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-5">
                <p className="bureauespdvmodifier__version-1">{"Version"}</p>
                <p className="bureauespdvmodifier__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-6">
                <p className="bureauespdvmodifier__tests-1">{"Tests"}</p>
                <p className="bureauespdvmodifier__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-7">
                <p className="bureauespdvmodifier__delai-1">{"Délai"}</p>
                <p className="bureauespdvmodifier__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-8">
                <p className="bureauespdvmodifier__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvmodifier__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-9">
                <p className="bureauespdvmodifier__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvmodifier__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvmodifier__cadre-10">
                <p className="bureauespdvmodifier__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvmodifier__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvmodifier__cadre-11">
              <h2 className="bureauespdvmodifier__que-voulez-vous-changer-1">{"Que voulez-vous changer ?"}</h2>
              <p className="bureauespdvmodifier__ecrivez-le-avec-vos-mots-1">{"Écrivez-le avec vos mots."}</p>
              <div className="bureauespdvmodifier__cadre-12">
                <textarea className="bureauespdvmodifier__exemple-ajouter-un-ecran-de--1" name="devis.modification" aria-label="Exemple : ajouter un écran de paiement." placeholder="Exemple : ajouter un écran de paiement." defaultValue={lire("champ.devis.modification", '')} onChange={(e) => ecrire("champ.devis.modification", e.target.value)} />
              </div>
              <Link className="bureauespdvmodifier__cadre-13" to="/mon-espace/devis/envoyee">
                <span className="bureauespdvmodifier__envoyer-ma-demande-1">{"Envoyer ma demande"}</span>
              </Link>
              <Link className="bureauespdvmodifier__cadre-14" to="/mon-espace/devis">
                <span className="bureauespdvmodifier__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
