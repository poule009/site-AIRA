import { Link, useNavigate } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg64b0507b from '../../assets/svg/pointilles-64b0507b.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg9fd9bad9 from '../../assets/svg/corps-du-ticket-9fd9bad9.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import svgf3950ddc from '../../assets/svg/bloc-f3950ddc.svg'
import './AuditQuestions.css'

export default function BureauAuditAuditQuestions() {
  const nav = useNavigate()
  return (
    <Bureau hauteur={1105}>
      <div className="bureauauditauditquestions__racine">
        <div className="bureauauditauditquestions__section-1">
          <div className="bureauauditauditquestions__bloc-1">
            <Link className="bureauauditauditquestions__votre-rapport-1" to="/audit/rapport">{"‹ Votre rapport"}</Link>
            <p className="bureauauditauditquestions__mon-espace-audit-ux-express-1">{"Mon espace · Audit UX express"}</p>
            <h2 className="bureauauditauditquestions__vos-questions-1">{"Vos questions."}</h2>
          </div>
          <p className="bureauauditauditquestions__ecrivez-toutes-vos-questions-1">{"Écrivez toutes vos questions ici. Vous les envoyez en une seule fois, sous 7 jours."}</p>
        </div>
        <div className="bureauauditauditquestions__section-2">
          <div className="bureauauditauditquestions__bloc-2">
            <div className="bureauauditauditquestions__grille-1">
              <div className="bureauauditauditquestions__v-1" />
              <div className="bureauauditauditquestions__v-2" />
              <div className="bureauauditauditquestions__v-3" />
              <div className="bureauauditauditquestions__v-4" />
              <div className="bureauauditauditquestions__v-5" />
              <div className="bureauauditauditquestions__v-6" />
              <div className="bureauauditauditquestions__v-7" />
              <div className="bureauauditauditquestions__v-8" />
              <div className="bureauauditauditquestions__v-9" />
              <div className="bureauauditauditquestions__v-10" />
              <div className="bureauauditauditquestions__v-11" />
              <div className="bureauauditauditquestions__v-12" />
              <div className="bureauauditauditquestions__v-13" />
              <div className="bureauauditauditquestions__v-14" />
              <div className="bureauauditauditquestions__v-15" />
              <div className="bureauauditauditquestions__v-16" />
              <div className="bureauauditauditquestions__v-17" />
              <div className="bureauauditauditquestions__v-18" />
              <div className="bureauauditauditquestions__v-19" />
              <div className="bureauauditauditquestions__v-20" />
              <div className="bureauauditauditquestions__v-21" />
              <div className="bureauauditauditquestions__v-22" />
              <div className="bureauauditauditquestions__v-23" />
              <div className="bureauauditauditquestions__v-24" />
              <div className="bureauauditauditquestions__v-25" />
              <div className="bureauauditauditquestions__v-26" />
              <div className="bureauauditauditquestions__v-27" />
              <div className="bureauauditauditquestions__v-28" />
              <div className="bureauauditauditquestions__v-29" />
              <div className="bureauauditauditquestions__v-30" />
              <div className="bureauauditauditquestions__v-31" />
              <div className="bureauauditauditquestions__v-32" />
              <div className="bureauauditauditquestions__v-33" />
              <div className="bureauauditauditquestions__v-34" />
              <div className="bureauauditauditquestions__h-1" />
              <div className="bureauauditauditquestions__h-2" />
              <div className="bureauauditauditquestions__h-3" />
              <div className="bureauauditauditquestions__h-4" />
              <div className="bureauauditauditquestions__h-5" />
              <div className="bureauauditauditquestions__h-6" />
              <div className="bureauauditauditquestions__h-7" />
              <div className="bureauauditauditquestions__h-8" />
              <div className="bureauauditauditquestions__h-9" />
              <div className="bureauauditauditquestions__h-10" />
              <div className="bureauauditauditquestions__h-11" />
              <div className="bureauauditauditquestions__h-12" />
              <div className="bureauauditauditquestions__h-13" />
              <div className="bureauauditauditquestions__h-14" />
              <div className="bureauauditauditquestions__h-15" />
            </div>
            <div className="bureauauditauditquestions__bloc-3">
              <div className="bureauauditauditquestions__bloc-4">
                <div className="bureauauditauditquestions__bloc-5">
                  <div className="bureauauditauditquestions__feuille-1">
                    <div className="bureauauditauditquestions__bloc-6">
                      <p className="bureauauditauditquestions__une-seule-serie-1">{"— Une seule série —"}</p>
                      <p className="bureauauditauditquestions__vos-questions-2">{"Vos questions"}</p>
                      <div className="bureauauditauditquestions__champ-1">
                        <div className="bureauauditauditquestions__ligne-1" />
                        <div className="bureauauditauditquestions__ligne-2" />
                        <div className="bureauauditauditquestions__ligne-3" />
                        <div className="bureauauditauditquestions__ligne-4" />
                        <div className="bureauauditauditquestions__ligne-5" />
                        <textarea className="bureauauditauditquestions__cliquez-pour-ecrire-1" name="audit.questions" aria-label="Cliquez pour écrire" placeholder="Cliquez pour écrire" defaultValue={lire("champ.audit.questions", '')} onChange={(e) => ecrire("champ.audit.questions", e.target.value)} />
                      </div>
                      <p className="bureauauditauditquestions__exemple-pourquoi-corriger-le-1">{"Exemple : pourquoi corriger le bouton en premier ?"}</p>
                    </div>
                    <div className="bureauauditauditquestions__ruban-1" />
                    <div className="bureauauditauditquestions__ruban-2" />
                  </div>
                </div>
                <div className="bureauauditauditquestions__bloc-7">
                  <div className="bureauauditauditquestions__bloc-8">
                    <div className="bureauauditauditquestions__ticket-1">
                      <img className="bureauauditauditquestions__corps-du-ticket-1" src={svg9fd9bad9} alt="" aria-hidden="true" />
                      <div className="bureauauditauditquestions__bloc-9">
                        <div className="bureauauditauditquestions__bloc-10">
                          <img className="bureauauditauditquestions__pointilles-1" src={svg64b0507b} alt="" aria-hidden="true" />
                          <span className="bureauauditauditquestions__aira-1">{"AIRA"}</span>
                          <p className="bureauauditauditquestions__questions-1">{"Questions"}</p>
                        </div>
                        <Link className="bureauauditauditquestions__bloc-11" to="/audit/questions/envoyees" onClick={(e) => { if (!(valide("audit.questions", "text"))) { e.preventDefault(); nav("/audit/questions/erreur") } }}>
                          <Link className="bureauauditauditquestions__bloc-12" to="/audit/questions/envoyees" onClick={(e) => { if (!(valide("audit.questions", "text"))) { e.preventDefault(); nav("/audit/questions/erreur") } }}>
                            <Link className="bureauauditauditquestions__bouton-rose-1" to="/audit/questions/envoyees" onClick={(e) => { if (!(valide("audit.questions", "text"))) { e.preventDefault(); nav("/audit/questions/erreur") } }}>
                              <span className="bureauauditauditquestions__bouton-1">{"Envoyer mes questions"}</span>
                            </Link>
                          </Link>
                        </Link>
                      </div>
                    </div>
                    <div className="bureauauditauditquestions__ruban-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditquestions__pied-de-page-1">
          <img className="bureauauditauditquestions__bloc-13" src={svgf3950ddc} alt="" aria-hidden="true" />
          <div className="bureauauditauditquestions__bloc-14">
            <div className="bureauauditauditquestions__pied-fin-1">
              <div className="bureauauditauditquestions__filet-1" />
              <div className="bureauauditauditquestions__bloc-15">
                <span className="bureauauditauditquestions__aira-2">{"AIRA"}</span>
                <p className="bureauauditauditquestions__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
              </div>
              <div className="bureauauditauditquestions__menu-1">
                <Link className="bureauauditauditquestions__offres-1" to="/offres">{"Offres"}</Link>
                <Link className="bureauauditauditquestions__travaux-1" to="/travaux">{"Travaux"}</Link>
                <Link className="bureauauditauditquestions__a-propos-1" to="/a-propos">{"À propos"}</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditquestions__entete-table-1">
          <Link className="bureauauditauditquestions__lien-1" to="/">
            <div className="bureauauditauditquestions__icone-aira-1">
              <div className="bureauauditauditquestions__group-1">
                <img className="bureauauditauditquestions__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
                <div className="bureauauditauditquestions__group-2">
                  <img className="bureauauditauditquestions__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                  <img className="bureauauditauditquestions__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="bureauauditauditquestions__aira-3">{"AIRA"}</span>
          </Link>
          <div className="bureauauditauditquestions__menu-2">
            <Link className="bureauauditauditquestions__offres-2" to="/offres">{"Offres"}</Link>
            <Link className="bureauauditauditquestions__travaux-2" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauauditauditquestions__a-propos-2" to="/a-propos">{"À propos"}</Link>
            <Link className="bureauauditauditquestions__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureauauditauditquestions__lien-2" to="/devis">
            <span className="bureauauditauditquestions__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
      </div>
    </Bureau>
  )
}
