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
import './DvCodeRenvoye.css'

export default function BureauEspDvCodeRenvoye() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvcoderenvoye__racine">
        <div className="bureauespdvcoderenvoye__icone-aira-1">
          <div className="bureauespdvcoderenvoye__group-1">
            <img className="bureauespdvcoderenvoye__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvcoderenvoye__group-2">
              <img className="bureauespdvcoderenvoye__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvcoderenvoye__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvcoderenvoye__aira-1">{"AIRA"}</span>
        <p className="bureauespdvcoderenvoye__offres-1">{"Offres"}</p>
        <p className="bureauespdvcoderenvoye__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvcoderenvoye__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvcoderenvoye__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvcoderenvoye__cadre-1">
          <p className="bureauespdvcoderenvoye__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvcoderenvoye__section-1-1">
          <Link className="bureauespdvcoderenvoye__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdvcoderenvoye__section-2-1">
          <h2 className="bureauespdvcoderenvoye__mon-devis-1">{"Mon devis."}</h2>
          <img className="bureauespdvcoderenvoye__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvcoderenvoye__section-3-1">
          <div className="bureauespdvcoderenvoye__cadre-2">
            <div className="bureauespdvcoderenvoye__cadre-3">
              <h2 className="bureauespdvcoderenvoye__votre-devis-1">{"Votre devis"}</h2>
              <div className="bureauespdvcoderenvoye__cadre-4">
                <p className="bureauespdvcoderenvoye__ecrans-1">{"Écrans"}</p>
                <p className="bureauespdvcoderenvoye__5-1">{"5"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-5">
                <p className="bureauespdvcoderenvoye__version-1">{"Version"}</p>
                <p className="bureauespdvcoderenvoye__mobile-1">{"Mobile"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-6">
                <p className="bureauespdvcoderenvoye__tests-1">{"Tests"}</p>
                <p className="bureauespdvcoderenvoye__non-inclus-1">{"Non inclus"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-7">
                <p className="bureauespdvcoderenvoye__delai-1">{"Délai"}</p>
                <p className="bureauespdvcoderenvoye__a-confirmer-1">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-8">
                <p className="bureauespdvcoderenvoye__retouches-1">{"Retouches"}</p>
                <p className="bureauespdvcoderenvoye__a-confirmer-2">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-9">
                <p className="bureauespdvcoderenvoye__devis-valable-1">{"Devis valable"}</p>
                <p className="bureauespdvcoderenvoye__a-confirmer-3">{"À confirmer"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-10">
                <p className="bureauespdvcoderenvoye__paiement-1">{"Paiement"}</p>
                <p className="bureauespdvcoderenvoye__wave-ou-orange-money-1">{"Wave ou Orange Money"}</p>
              </div>
            </div>
            <div className="bureauespdvcoderenvoye__cadre-11">
              <h2 className="bureauespdvcoderenvoye__confirmez-avec-votre-code-1">{"Confirmez avec votre code."}</h2>
              <p className="bureauespdvcoderenvoye__envoye-sur-whatsapp-au-77-67-1">{"Envoyé sur WhatsApp au 77 ••• •• 67. Vous acceptez ce devis à 265 000 FCFA."}</p>
              <div className="bureauespdvcoderenvoye__cadre-12">
                <p className="bureauespdvcoderenvoye__x-1">{"•"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-13">
                <p className="bureauespdvcoderenvoye__x-2">{"•"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-14">
                <p className="bureauespdvcoderenvoye__x-3">{"•"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-15">
                <p className="bureauespdvcoderenvoye__x-4">{"•"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-16">
                <p className="bureauespdvcoderenvoye__x-5">{"•"}</p>
              </div>
              <div className="bureauespdvcoderenvoye__cadre-17">
                <p className="bureauespdvcoderenvoye__x-6">{"•"}</p>
              </div>
              <p className="bureauespdvcoderenvoye__nouveau-code-envoye-1">{"Nouveau code envoyé."}</p>
              <Link className="bureauespdvcoderenvoye__cadre-18" to="/mon-espace/devis/accepte" onClick={() => { ecrire("etat", "acompte") }}>
                <span className="bureauespdvcoderenvoye__accepter-le-devis-1">{"Accepter le devis"}</span>
              </Link>
              <Link className="bureauespdvcoderenvoye__cadre-19" to="/mon-espace/devis">
                <span className="bureauespdvcoderenvoye__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
