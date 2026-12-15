import { Link } from 'react-router-dom'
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
import './DetQuestionsEnvoyees.css'

export default function BureauEspDetQuestionsEnvoyees() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdetquestionsenvoyees__racine">
        <div className="bureauespdetquestionsenvoyees__icone-aira-1">
          <div className="bureauespdetquestionsenvoyees__group-1">
            <img className="bureauespdetquestionsenvoyees__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetquestionsenvoyees__group-2">
              <img className="bureauespdetquestionsenvoyees__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetquestionsenvoyees__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetquestionsenvoyees__aira-1">{"AIRA"}</span>
        <p className="bureauespdetquestionsenvoyees__offres-1">{"Offres"}</p>
        <p className="bureauespdetquestionsenvoyees__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetquestionsenvoyees__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetquestionsenvoyees__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetquestionsenvoyees__cadre-1">
          <p className="bureauespdetquestionsenvoyees__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetquestionsenvoyees__section-1-1">
          <h2 className="bureauespdetquestionsenvoyees__questions-envoyees-1">{"Questions envoyées."}</h2>
          <img className="bureauespdetquestionsenvoyees__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetquestionsenvoyees__section-2-1">
          <div className="bureauespdetquestionsenvoyees__cadre-2">
            <div className="bureauespdetquestionsenvoyees__cadre-3">
              <p className="bureauespdetquestionsenvoyees__nous-vous-repondons-par-what-1">{"Nous vous répondons par WhatsApp ou par e-mail, selon votre choix."}</p>
              <p className="bureauespdetquestionsenvoyees__c-etait-votre-serie-de-quest-1">{"C’était votre série de questions comprise dans l’audit."}</p>
              <p className="bureauespdetquestionsenvoyees__votre-question-1">{"Votre question"}</p>
              <p className="bureauespdetquestionsenvoyees__pourquoi-corriger-le-bouton--1">{"Pourquoi corriger le bouton en premier ?"}</p>
              <Link className="bureauespdetquestionsenvoyees__cadre-4" to="/mon-espace/demande/rapport">
                <span className="bureauespdetquestionsenvoyees__revenir-au-rapport-1">{"Revenir au rapport"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
