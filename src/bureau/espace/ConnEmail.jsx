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
import './ConnEmail.css'

export default function BureauEspConnEmail() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconnemail__racine">
        <div className="bureauespconnemail__icone-aira-1">
          <div className="bureauespconnemail__group-1">
            <img className="bureauespconnemail__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconnemail__group-2">
              <img className="bureauespconnemail__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconnemail__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconnemail__aira-1">{"AIRA"}</span>
        <p className="bureauespconnemail__offres-1">{"Offres"}</p>
        <p className="bureauespconnemail__travaux-1">{"Travaux"}</p>
        <p className="bureauespconnemail__a-propos-1">{"À propos"}</p>
        <p className="bureauespconnemail__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconnemail__cadre-1">
          <p className="bureauespconnemail__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconnemail__section-1-1">
          <div className="bureauespconnemail__cadre-2">
            <h2 className="bureauespconnemail__connectez-vous-sans-mot-de-p-1">{"Connectez-vous sans mot de passe."}</h2>
            <div className="bureauespconnemail__cadre-3">
              <Link className="bureauespconnemail__retour-1" to="/">{"‹ Retour"}</Link>
              <p className="bureauespconnemail__recevoir-le-code-par-1">{"Recevoir le code par"}</p>
              <Link className="bureauespconnemail__cadre-4" to="/connexion">
                <span className="bureauespconnemail__whatsapp-1">{"WhatsApp"}</span>
                <div className="bureauespconnemail__cadre-5">
                  <span className="bureauespconnemail__e-mail-1">{"E-mail"}</span>
                </div>
              </Link>
              <p className="bureauespconnemail__adresse-e-mail-1">{"Adresse e-mail"}</p>
              <div className="bureauespconnemail__cadre-6">
                <input className="bureauespconnemail__nom-exemple-com-1" name="connexion.email" aria-label="nom@exemple.com" placeholder="nom@exemple.com" defaultValue={lire("champ.connexion.email", '')} onChange={(e) => ecrire("champ.connexion.email", e.target.value)} />
              </div>
              <Link className="bureauespconnemail__cadre-7" to="/connexion/code">
                <span className="bureauespconnemail__recevoir-le-code-1">{"Recevoir le code"}</span>
              </Link>
              <Link className="bureauespconnemail__je-n-ai-plus-acces-a-ce-cont-1" to="/connexion/aide">{"Je n’ai plus accès à ce contact"}</Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
