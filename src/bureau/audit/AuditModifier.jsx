import { Link, useNavigate } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svga6b97101 from '../../assets/svg/bloc-a6b97101.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svgdbceff68 from '../../assets/svg/pointilles-dbceff68.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import svgefcb9d18 from '../../assets/svg/corps-du-ticket-efcb9d18.svg'
import './AuditModifier.css'

export default function BureauAuditAuditModifier() {
  const nav = useNavigate()
  return (
    <Bureau hauteur={1105}>
      <div className="bureauauditauditmodifier__racine">
        <div className="bureauauditauditmodifier__section-1">
          <div className="bureauauditauditmodifier__bloc-1">
            <Link className="bureauauditauditmodifier__votre-devis-1" to="/audit/devis">{"‹ Votre devis"}</Link>
            <p className="bureauauditauditmodifier__mon-espace-audit-ux-express-1">{"Mon espace · Audit UX express"}</p>
            <h2 className="bureauauditauditmodifier__modifier-le-devis-1">{"Modifier le devis."}</h2>
          </div>
          <p className="bureauauditauditmodifier__dites-nous-ce-qu-il-faut-cha-1">{"Dites-nous ce qu’il faut changer. Nous vous répondons ensuite."}</p>
        </div>
        <div className="bureauauditauditmodifier__section-2">
          <div className="bureauauditauditmodifier__bloc-2">
            <div className="bureauauditauditmodifier__grille-1">
              <div className="bureauauditauditmodifier__v-1" />
              <div className="bureauauditauditmodifier__v-2" />
              <div className="bureauauditauditmodifier__v-3" />
              <div className="bureauauditauditmodifier__v-4" />
              <div className="bureauauditauditmodifier__v-5" />
              <div className="bureauauditauditmodifier__v-6" />
              <div className="bureauauditauditmodifier__v-7" />
              <div className="bureauauditauditmodifier__v-8" />
              <div className="bureauauditauditmodifier__v-9" />
              <div className="bureauauditauditmodifier__v-10" />
              <div className="bureauauditauditmodifier__v-11" />
              <div className="bureauauditauditmodifier__v-12" />
              <div className="bureauauditauditmodifier__v-13" />
              <div className="bureauauditauditmodifier__v-14" />
              <div className="bureauauditauditmodifier__v-15" />
              <div className="bureauauditauditmodifier__v-16" />
              <div className="bureauauditauditmodifier__v-17" />
              <div className="bureauauditauditmodifier__v-18" />
              <div className="bureauauditauditmodifier__v-19" />
              <div className="bureauauditauditmodifier__v-20" />
              <div className="bureauauditauditmodifier__v-21" />
              <div className="bureauauditauditmodifier__v-22" />
              <div className="bureauauditauditmodifier__v-23" />
              <div className="bureauauditauditmodifier__v-24" />
              <div className="bureauauditauditmodifier__v-25" />
              <div className="bureauauditauditmodifier__v-26" />
              <div className="bureauauditauditmodifier__v-27" />
              <div className="bureauauditauditmodifier__v-28" />
              <div className="bureauauditauditmodifier__v-29" />
              <div className="bureauauditauditmodifier__v-30" />
              <div className="bureauauditauditmodifier__v-31" />
              <div className="bureauauditauditmodifier__v-32" />
              <div className="bureauauditauditmodifier__v-33" />
              <div className="bureauauditauditmodifier__v-34" />
              <div className="bureauauditauditmodifier__h-1" />
              <div className="bureauauditauditmodifier__h-2" />
              <div className="bureauauditauditmodifier__h-3" />
              <div className="bureauauditauditmodifier__h-4" />
              <div className="bureauauditauditmodifier__h-5" />
              <div className="bureauauditauditmodifier__h-6" />
              <div className="bureauauditauditmodifier__h-7" />
              <div className="bureauauditauditmodifier__h-8" />
              <div className="bureauauditauditmodifier__h-9" />
              <div className="bureauauditauditmodifier__h-10" />
              <div className="bureauauditauditmodifier__h-11" />
              <div className="bureauauditauditmodifier__h-12" />
              <div className="bureauauditauditmodifier__h-13" />
              <div className="bureauauditauditmodifier__h-14" />
              <div className="bureauauditauditmodifier__h-15" />
            </div>
            <div className="bureauauditauditmodifier__bloc-3">
              <div className="bureauauditauditmodifier__bloc-4">
                <div className="bureauauditauditmodifier__bloc-5">
                  <div className="bureauauditauditmodifier__feuille-1">
                    <div className="bureauauditauditmodifier__bloc-6">
                      <p className="bureauauditauditmodifier__votre-demande-1">{"— Votre demande —"}</p>
                      <p className="bureauauditauditmodifier__que-faut-il-changer-1">{"Que faut-il changer ?"}</p>
                      <div className="bureauauditauditmodifier__champ-1">
                        <div className="bureauauditauditmodifier__ligne-1" />
                        <div className="bureauauditauditmodifier__ligne-2" />
                        <div className="bureauauditauditmodifier__ligne-3" />
                        <div className="bureauauditauditmodifier__ligne-4" />
                        <div className="bureauauditauditmodifier__ligne-5" />
                        <textarea className="bureauauditauditmodifier__cliquez-pour-ecrire-1" name="audit.modif" aria-label="Cliquez pour écrire" placeholder="Cliquez pour écrire" defaultValue={lire("champ.audit.modif", '')} onChange={(e) => ecrire("champ.audit.modif", e.target.value)} />
                      </div>
                      <p className="bureauauditauditmodifier__exemple-verifier-une-autre-t-1">{"Exemple : vérifier une autre tâche, ou l’ordinateur au lieu du téléphone."}</p>
                    </div>
                    <div className="bureauauditauditmodifier__ruban-1" />
                    <div className="bureauauditauditmodifier__ruban-2" />
                  </div>
                </div>
                <div className="bureauauditauditmodifier__bloc-7">
                  <div className="bureauauditauditmodifier__bloc-8">
                    <div className="bureauauditauditmodifier__ticket-1">
                      <img className="bureauauditauditmodifier__corps-du-ticket-1" src={svgefcb9d18} alt="" aria-hidden="true" />
                      <div className="bureauauditauditmodifier__bloc-9">
                        <div className="bureauauditauditmodifier__bloc-10">
                          <img className="bureauauditauditmodifier__pointilles-1" src={svgdbceff68} alt="" aria-hidden="true" />
                          <span className="bureauauditauditmodifier__aira-1">{"AIRA"}</span>
                          <p className="bureauauditauditmodifier__modification-1">{"Modification"}</p>
                        </div>
                        <div className="bureauauditauditmodifier__bloc-11">
                          <Link className="bureauauditauditmodifier__bloc-12" to="/audit/devis/modification-demandee" onClick={(e) => { if (!(valide("audit.modif", "text"))) { e.preventDefault(); nav("/audit/devis/modifier/erreur") } }}>
                            <Link className="bureauauditauditmodifier__bouton-rose-1" to="/audit/devis/modification-demandee" onClick={(e) => { if (!(valide("audit.modif", "text"))) { e.preventDefault(); nav("/audit/devis/modifier/erreur") } }}>
                              <span className="bureauauditauditmodifier__bouton-1">{"Envoyer ma demande"}</span>
                            </Link>
                          </Link>
                          <Link className="bureauauditauditmodifier__bloc-13" to="/audit/devis">
                            <Link className="bureauauditauditmodifier__bouton-contour-1" to="/audit/devis">
                              <span className="bureauauditauditmodifier__bouton-2">{"Annuler"}</span>
                            </Link>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="bureauauditauditmodifier__ruban-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditmodifier__pied-de-page-1">
          <img className="bureauauditauditmodifier__bloc-14" src={svga6b97101} alt="" aria-hidden="true" />
          <div className="bureauauditauditmodifier__bloc-15">
            <div className="bureauauditauditmodifier__pied-fin-1">
              <div className="bureauauditauditmodifier__filet-1" />
              <div className="bureauauditauditmodifier__bloc-16">
                <span className="bureauauditauditmodifier__aira-2">{"AIRA"}</span>
                <p className="bureauauditauditmodifier__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
              </div>
              <div className="bureauauditauditmodifier__menu-1">
                <Link className="bureauauditauditmodifier__offres-1" to="/offres">{"Offres"}</Link>
                <Link className="bureauauditauditmodifier__travaux-1" to="/travaux">{"Travaux"}</Link>
                <Link className="bureauauditauditmodifier__a-propos-1" to="/a-propos">{"À propos"}</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditmodifier__entete-table-1">
          <Link className="bureauauditauditmodifier__lien-1" to="/">
            <div className="bureauauditauditmodifier__icone-aira-1">
              <div className="bureauauditauditmodifier__group-1">
                <img className="bureauauditauditmodifier__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
                <div className="bureauauditauditmodifier__group-2">
                  <img className="bureauauditauditmodifier__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                  <img className="bureauauditauditmodifier__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="bureauauditauditmodifier__aira-3">{"AIRA"}</span>
          </Link>
          <div className="bureauauditauditmodifier__menu-2">
            <Link className="bureauauditauditmodifier__offres-2" to="/offres">{"Offres"}</Link>
            <Link className="bureauauditauditmodifier__travaux-2" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauauditauditmodifier__a-propos-2" to="/a-propos">{"À propos"}</Link>
            <Link className="bureauauditauditmodifier__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureauauditauditmodifier__lien-2" to="/devis">
            <span className="bureauauditauditmodifier__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
      </div>
    </Bureau>
  )
}
