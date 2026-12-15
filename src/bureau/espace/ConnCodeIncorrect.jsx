import { Link } from 'react-router-dom'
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
import './ConnCodeIncorrect.css'

export default function BureauEspConnCodeIncorrect() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconncodeincorrect__racine">
        <div className="bureauespconncodeincorrect__icone-aira-1">
          <div className="bureauespconncodeincorrect__group-1">
            <img className="bureauespconncodeincorrect__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconncodeincorrect__group-2">
              <img className="bureauespconncodeincorrect__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconncodeincorrect__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconncodeincorrect__aira-1">{"AIRA"}</span>
        <p className="bureauespconncodeincorrect__offres-1">{"Offres"}</p>
        <p className="bureauespconncodeincorrect__travaux-1">{"Travaux"}</p>
        <p className="bureauespconncodeincorrect__a-propos-1">{"À propos"}</p>
        <p className="bureauespconncodeincorrect__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconncodeincorrect__cadre-1">
          <p className="bureauespconncodeincorrect__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconncodeincorrect__section-1-1">
          <div className="bureauespconncodeincorrect__cadre-2">
            <h2 className="bureauespconncodeincorrect__votre-code-1">{"Votre code."}</h2>
            <div className="bureauespconncodeincorrect__cadre-3">
              <Link className="bureauespconncodeincorrect__retour-1" to="/connexion">{"‹ Retour"}</Link>
              <p className="bureauespconncodeincorrect__envoye-sur-whatsapp-au-1">{"Envoyé sur WhatsApp au"}</p>
              <p className="bureauespconncodeincorrect__77-67-1">{"77 ••• •• 67"}</p>
              <div className="bureauespconncodeincorrect__cadre-4">
                <p className="bureauespconncodeincorrect__x-1">{"•"}</p>
              </div>
              <div className="bureauespconncodeincorrect__cadre-5">
                <p className="bureauespconncodeincorrect__x-2">{"•"}</p>
              </div>
              <div className="bureauespconncodeincorrect__cadre-6">
                <p className="bureauespconncodeincorrect__x-3">{"•"}</p>
              </div>
              <div className="bureauespconncodeincorrect__cadre-7">
                <p className="bureauespconncodeincorrect__x-4">{"•"}</p>
              </div>
              <div className="bureauespconncodeincorrect__cadre-8">
                <p className="bureauespconncodeincorrect__x-5">{"•"}</p>
              </div>
              <div className="bureauespconncodeincorrect__cadre-9">
                <p className="bureauespconncodeincorrect__x-6">{"•"}</p>
              </div>
              <p className="bureauespconncodeincorrect__code-incorrect-reessayez-ou--1">{"Code incorrect. Réessayez ou demandez un nouveau code."}</p>
              <Link className="bureauespconncodeincorrect__renvoyer-le-code-1" to="/connexion/code-renvoye">{"Renvoyer le code"}</Link>
              <Link className="bureauespconncodeincorrect__cadre-10" to="/mon-espace">
                <span className="bureauespconncodeincorrect__entrer-1">{"Entrer"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
