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
import './ConnWhatsapp.css'

export default function BureauEspConnWhatsapp() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconnwhatsapp__racine">
        <div className="bureauespconnwhatsapp__icone-aira-1">
          <div className="bureauespconnwhatsapp__group-1">
            <img className="bureauespconnwhatsapp__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconnwhatsapp__group-2">
              <img className="bureauespconnwhatsapp__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconnwhatsapp__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconnwhatsapp__aira-1">{"AIRA"}</span>
        <p className="bureauespconnwhatsapp__offres-1">{"Offres"}</p>
        <p className="bureauespconnwhatsapp__travaux-1">{"Travaux"}</p>
        <p className="bureauespconnwhatsapp__a-propos-1">{"À propos"}</p>
        <p className="bureauespconnwhatsapp__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconnwhatsapp__cadre-1">
          <p className="bureauespconnwhatsapp__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconnwhatsapp__section-1-1">
          <div className="bureauespconnwhatsapp__cadre-2">
            <h2 className="bureauespconnwhatsapp__connectez-vous-sans-mot-de-p-1">{"Connectez-vous sans mot de passe."}</h2>
            <div className="bureauespconnwhatsapp__cadre-3">
              <Link className="bureauespconnwhatsapp__retour-1" to="/">{"‹ Retour"}</Link>
              <p className="bureauespconnwhatsapp__recevoir-le-code-par-1">{"Recevoir le code par"}</p>
              <div className="bureauespconnwhatsapp__cadre-4">
                <div className="bureauespconnwhatsapp__cadre-5">
                  <p className="bureauespconnwhatsapp__whatsapp-1">{"WhatsApp"}</p>
                </div>
                <p className="bureauespconnwhatsapp__e-mail-1">{"E-mail"}</p>
              </div>
              <p className="bureauespconnwhatsapp__numero-whatsapp-1">{"Numéro WhatsApp"}</p>
              <div className="bureauespconnwhatsapp__cadre-6">
                <input className="bureauespconnwhatsapp__7x-xxx-xx-xx-1" name="connexion.numero" aria-label="7X XXX XX XX" placeholder="7X XXX XX XX" defaultValue={lire("champ.connexion.numero", '')} onChange={(e) => ecrire("champ.connexion.numero", e.target.value)} />
              </div>
              <Link className="bureauespconnwhatsapp__cadre-7" to="/connexion/code">
                <span className="bureauespconnwhatsapp__recevoir-le-code-1">{"Recevoir le code"}</span>
              </Link>
              <Link className="bureauespconnwhatsapp__je-n-ai-plus-acces-a-ce-cont-1" to="/connexion/aide">{"Je n’ai plus accès à ce contact"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
