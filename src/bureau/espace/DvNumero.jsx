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
import './DvNumero.css'

export default function BureauEspDvNumero() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdvnumero__racine">
        <div className="bureauespdvnumero__icone-aira-1">
          <div className="bureauespdvnumero__group-1">
            <img className="bureauespdvnumero__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdvnumero__group-2">
              <img className="bureauespdvnumero__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdvnumero__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdvnumero__aira-1">{"AIRA"}</span>
        <p className="bureauespdvnumero__offres-1">{"Offres"}</p>
        <p className="bureauespdvnumero__travaux-1">{"Travaux"}</p>
        <p className="bureauespdvnumero__a-propos-1">{"À propos"}</p>
        <p className="bureauespdvnumero__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdvnumero__cadre-1">
          <p className="bureauespdvnumero__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdvnumero__section-1-1">
          <Link className="bureauespdvnumero__mon-devis-1" to="/mon-espace/devis">{"‹ Mon devis"}</Link>
        </div>
        <div className="bureauespdvnumero__section-2-1">
          <h2 className="bureauespdvnumero__votre-numero-1">{"Votre numéro."}</h2>
          <img className="bureauespdvnumero__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdvnumero__section-3-1">
          <div className="bureauespdvnumero__cadre-2">
            <div className="bureauespdvnumero__cadre-3">
              <h2 className="bureauespdvnumero__quel-numero-whatsapp-voulez--1">{"Quel numéro WhatsApp voulez-vous utiliser ?"}</h2>
              <p className="bureauespdvnumero__numero-whatsapp-1">{"Numéro WhatsApp"}</p>
              <div className="bureauespdvnumero__cadre-4">
                <input className="bureauespdvnumero__7x-xxx-xx-xx-1" name="devis.numero" aria-label="7X XXX XX XX" placeholder="7X XXX XX XX" defaultValue={lire("champ.devis.numero", '')} onChange={(e) => ecrire("champ.devis.numero", e.target.value)} />
              </div>
              <Link className="bureauespdvnumero__cadre-5" to="/mon-espace/devis/numero-maj">
                <span className="bureauespdvnumero__mettre-a-jour-le-numero-1">{"Mettre à jour le numéro"}</span>
              </Link>
              <Link className="bureauespdvnumero__cadre-6" to="/mon-espace/devis">
                <span className="bureauespdvnumero__annuler-1">{"Annuler"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
