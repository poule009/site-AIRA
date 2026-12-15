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
import './DetQuestions.css'

export default function BureauEspDetQuestions() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdetquestions__racine">
        <div className="bureauespdetquestions__icone-aira-1">
          <div className="bureauespdetquestions__group-1">
            <img className="bureauespdetquestions__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetquestions__group-2">
              <img className="bureauespdetquestions__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetquestions__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetquestions__aira-1">{"AIRA"}</span>
        <p className="bureauespdetquestions__offres-1">{"Offres"}</p>
        <p className="bureauespdetquestions__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetquestions__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetquestions__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetquestions__cadre-1">
          <p className="bureauespdetquestions__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetquestions__section-1-1">
          <Link className="bureauespdetquestions__retour-au-rapport-1" to="/mon-espace/demande/rapport">{"‹ Retour au rapport"}</Link>
        </div>
        <div className="bureauespdetquestions__section-2-1">
          <h2 className="bureauespdetquestions__vos-questions-1">{"Vos questions."}</h2>
          <img className="bureauespdetquestions__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetquestions__section-3-1">
          <div className="bureauespdetquestions__cadre-2">
            <div className="bureauespdetquestions__cadre-3">
              <p className="bureauespdetquestions__ecrivez-toutes-vos-questions-1">{"Écrivez toutes vos questions ici. Vous les envoyez en une seule fois, sous 7 jours."}</p>
              <p className="bureauespdetquestions__vos-questions-2">{"Vos questions"}</p>
              <div className="bureauespdetquestions__cadre-4">
                <textarea className="bureauespdetquestions__exemple-pourquoi-corriger-le-1" name="questions.texte" aria-label="Exemple : pourquoi corriger le bouton en premier ?" placeholder="Exemple : pourquoi corriger le bouton en premier ?" defaultValue={lire("champ.questions.texte", '')} onChange={(e) => ecrire("champ.questions.texte", e.target.value)} />
              </div>
              <Link className="bureauespdetquestions__cadre-5" to="/mon-espace/demande/questions-envoyees">
                <span className="bureauespdetquestions__envoyer-mes-questions-1">{"Envoyer mes questions"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
