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
import './DvRefuser.css'

export default function BureauEspDvRefuser() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvrefuser__racine">
        <div className="bureauespdvrefuser__icone-aira-1">
          <div className="bureauespdvrefuser__group-1">
            <img className="bureauespdvrefuser__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvrefuser__group-2">
              <img className="bureauespdvrefuser__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvrefuser__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvrefuser__aira-1">{"AIRA"}</span>
        <p className="bureauespdvrefuser__offres-1">{"Offres"}</p>
        <p className="bureauespdvrefuser__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvrefuser__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvrefuser__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvrefuser__cadre-1">
          <p className="bureauespdvrefuser__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvrefuser__section-1-1">
          <Link className="bureauespdvrefuser__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvrefuser__section-2-1">
          <h2 className="bureauespdvrefuser__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvrefuser__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvrefuser__section-3-1">
          <div className="bureauespdvrefuser__cadre-2">
            <div className="bureauespdvrefuser__cadre-3">
              <h2 className="bureauespdvrefuser__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvrefuser__cadre-4">
                <p className="bureauespdvrefuser__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvrefuser__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-5">
                <p className="bureauespdvrefuser__version-1">{"Version"}</p>
                <p className="bureauespdvrefuser__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-6">
                <p className="bureauespdvrefuser__tests-1">{"Tests"}</p>
                <p className="bureauespdvrefuser__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-7">
                <p className="bureauespdvrefuser__delai-1">{"Délai"}</p>
                <p className="bureauespdvrefuser__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-8">
                <p className="bureauespdvrefuser__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvrefuser__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-9">
                <p className="bureauespdvrefuser__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvrefuser__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvrefuser__cadre-10">
                <p className="bureauespdvrefuser__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvrefuser__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvrefuser__cadre-11">
              <h2 className="bureauespdvrefuser__refuser-ce-devis-1">{"Refuser ce devis ?"}</h2>
              <p className="bureauespdvrefuser__rien-ne-demarre-vous-pouvez--1">{"Rien ne démarre. Vous pouvez dire pourquoi."}</p>
              <textarea className="bureauespdvrefuser__votre-raison-facultatif-1" name="devis.raison" aria-label="Votre raison (facultatif)" placeholder="Votre raison (facultatif)" defaultValue={lire("champ.devis.raison", '')} onChange={(e) => ecrire("champ.devis.raison", e.target.value)} />
              <div className="bureauespdvrefuser__cadre-12" />
              <Link className="bureauespdvrefuser__cadre-13" to="/mon-espace/devis/refuse" onClick={() => { ecrire("etat", "refuse") }}>
                <span className="bureauespdvrefuser__refuser-le-devis-1">{"Refuser le devis"}</span>
              </Link>
              <Link className="bureauespdvrefuser__cadre-14" to="/mon-espace/devis">
                <span className="bureauespdvrefuser__garder-le-devis-1">{"Garder le devis"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
