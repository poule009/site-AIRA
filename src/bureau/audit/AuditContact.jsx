import { Link, useNavigate } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
import Bureau from '../Bureau.jsx'
import svg01bd914e from '../../assets/svg/bloc-01bd914e.svg'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg39b85e06 from '../../assets/svg/corps-du-ticket-39b85e06.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg5e5e145c from '../../assets/svg/dash-5e5e145c.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svgdbceff68 from '../../assets/svg/pointilles-dbceff68.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './AuditContact.css'

export default function BureauAuditAuditContact() {
  const nav = useNavigate()
  return (
    <Bureau hauteur={1130}>
      <div className="bureauauditauditcontact__racine">
        <div className="bureauauditauditcontact__section-1">
          <div className="bureauauditauditcontact__bloc-1">
            <Link className="bureauauditauditcontact__votre-produit-1" to="/audit/produit/choisi">{"‹ Votre produit"}</Link>
            <p className="bureauauditauditcontact__etape-2-sur-2-1">{"Étape 2 sur 2"}</p>
            <h2 className="bureauauditauditcontact__ou-vous-repondre-1">{"Où vous répondre ?"}</h2>
          </div>
          <p className="bureauauditauditcontact__un-prenom-et-un-contact-suff-1">{"Un prénom et un contact suffisent. Nous répondons par WhatsApp ou par e-mail."}</p>
        </div>
        <div className="bureauauditauditcontact__section-2">
          <div className="bureauauditauditcontact__bloc-2">
            <div className="bureauauditauditcontact__grille-1">
              <div className="bureauauditauditcontact__v-1" />
              <div className="bureauauditauditcontact__v-2" />
              <div className="bureauauditauditcontact__v-3" />
              <div className="bureauauditauditcontact__v-4" />
              <div className="bureauauditauditcontact__v-5" />
              <div className="bureauauditauditcontact__v-6" />
              <div className="bureauauditauditcontact__v-7" />
              <div className="bureauauditauditcontact__v-8" />
              <div className="bureauauditauditcontact__v-9" />
              <div className="bureauauditauditcontact__v-10" />
              <div className="bureauauditauditcontact__v-11" />
              <div className="bureauauditauditcontact__v-12" />
              <div className="bureauauditauditcontact__v-13" />
              <div className="bureauauditauditcontact__v-14" />
              <div className="bureauauditauditcontact__v-15" />
              <div className="bureauauditauditcontact__v-16" />
              <div className="bureauauditauditcontact__v-17" />
              <div className="bureauauditauditcontact__v-18" />
              <div className="bureauauditauditcontact__v-19" />
              <div className="bureauauditauditcontact__v-20" />
              <div className="bureauauditauditcontact__v-21" />
              <div className="bureauauditauditcontact__v-22" />
              <div className="bureauauditauditcontact__v-23" />
              <div className="bureauauditauditcontact__v-24" />
              <div className="bureauauditauditcontact__v-25" />
              <div className="bureauauditauditcontact__v-26" />
              <div className="bureauauditauditcontact__v-27" />
              <div className="bureauauditauditcontact__v-28" />
              <div className="bureauauditauditcontact__v-29" />
              <div className="bureauauditauditcontact__v-30" />
              <div className="bureauauditauditcontact__v-31" />
              <div className="bureauauditauditcontact__v-32" />
              <div className="bureauauditauditcontact__v-33" />
              <div className="bureauauditauditcontact__v-34" />
              <div className="bureauauditauditcontact__h-1" />
              <div className="bureauauditauditcontact__h-2" />
              <div className="bureauauditauditcontact__h-3" />
              <div className="bureauauditauditcontact__h-4" />
              <div className="bureauauditauditcontact__h-5" />
              <div className="bureauauditauditcontact__h-6" />
              <div className="bureauauditauditcontact__h-7" />
              <div className="bureauauditauditcontact__h-8" />
              <div className="bureauauditauditcontact__h-9" />
              <div className="bureauauditauditcontact__h-10" />
              <div className="bureauauditauditcontact__h-11" />
              <div className="bureauauditauditcontact__h-12" />
              <div className="bureauauditauditcontact__h-13" />
              <div className="bureauauditauditcontact__h-14" />
              <div className="bureauauditauditcontact__h-15" />
            </div>
            <div className="bureauauditauditcontact__bloc-3">
              <div className="bureauauditauditcontact__bloc-4">
                <div className="bureauauditauditcontact__bloc-5">
                  <div className="bureauauditauditcontact__feuille-1">
                    <div className="bureauauditauditcontact__bloc-6">
                      <p className="bureauauditauditcontact__ou-vous-repondre-2">{"— Où vous répondre —"}</p>
                      <p className="bureauauditauditcontact__prenom-1">{"Prénom"}</p>
                      <div className="bureauauditauditcontact__champ-1">
                        <input className="bureauauditauditcontact__cliquez-pour-ecrire-1" name="audit.prenom" aria-label="Cliquez pour écrire" placeholder="Cliquez pour écrire" defaultValue={lire("champ.audit.prenom", '')} onChange={(e) => ecrire("champ.audit.prenom", e.target.value)} />
                      </div>
                      <p className="bureauauditauditcontact__repondez-moi-par-1">{"Répondez-moi par"}</p>
                      <div className="bureauauditauditcontact__bloc-7">
                        <div className="bureauauditauditcontact__carte-choix-1">
                          <p className="bureauauditauditcontact__whatsapp-1">{"WhatsApp"}</p>
                          <p className="bureauauditauditcontact__x-1">{"✓"}</p>
                          <div className="bureauauditauditcontact__anneau-1" />
                        </div>
                        <Link className="bureauauditauditcontact__carte-choix-2" to="/audit/contact/email">
                          <span className="bureauauditauditcontact__e-mail-1">{"E-mail"}</span>
                        </Link>
                      </div>
                      <p className="bureauauditauditcontact__numero-whatsapp-1">{"Numéro WhatsApp"}</p>
                      <div className="bureauauditauditcontact__champ-2">
                        <input className="bureauauditauditcontact__exemple-77-000-00-00-1" name="audit.tel" aria-label="Exemple : 77 000 00 00" placeholder="Exemple : 77 000 00 00" defaultValue={lire("champ.audit.tel", '')} onChange={(e) => ecrire("champ.audit.tel", e.target.value)} />
                      </div>
                    </div>
                    <div className="bureauauditauditcontact__ruban-1" />
                    <div className="bureauauditauditcontact__ruban-2" />
                  </div>
                </div>
                <div className="bureauauditauditcontact__bloc-8">
                  <div className="bureauauditauditcontact__bloc-9">
                    <div className="bureauauditauditcontact__ticket-1">
                      <img className="bureauauditauditcontact__corps-du-ticket-1" src={svg39b85e06} alt="" aria-hidden="true" />
                      <div className="bureauauditauditcontact__bloc-10">
                        <div className="bureauauditauditcontact__bloc-11">
                          <img className="bureauauditauditcontact__pointilles-1" src={svgdbceff68} alt="" aria-hidden="true" />
                          <span className="bureauauditauditcontact__aira-1">{"AIRA"}</span>
                          <p className="bureauauditauditcontact__votre-demande-1">{"Votre demande"}</p>
                        </div>
                        <div className="bureauauditauditcontact__bloc-12">
                          <h2 className="bureauauditauditcontact__audit-ux-express-1">{"Audit UX express"}</h2>
                          <p className="bureauauditauditcontact__taches-selectionnees-1">{"Tâches sélectionnées"}</p>
                          <p className="bureauauditauditcontact__200-000-fcfa-5-jours-ouvres-1">{"200 000 FCFA · 5 jours ouvrés"}</p>
                          <img className="bureauauditauditcontact__dash-1" src={svg5e5e145c} alt="" aria-hidden="true" />
                          <Link className="bureauauditauditcontact__bloc-13" to="/audit/envoyee" onClick={(e) => { if (!(valide("audit.prenom", "text") && valide("audit.tel", "phone"))) { e.preventDefault(); nav("/audit/contact/erreur") } }}>
                            <Link className="bureauauditauditcontact__bouton-rose-1" to="/audit/envoyee" onClick={(e) => { if (!(valide("audit.prenom", "text") && valide("audit.tel", "phone"))) { e.preventDefault(); nav("/audit/contact/erreur") } }}>
                              <span className="bureauauditauditcontact__bouton-1">{"Envoyer ma demande"}</span>
                            </Link>
                          </Link>
                          <p className="bureauauditauditcontact__vos-coordonnees-servent-a-re-1">{"Vos coordonnées servent à répondre à votre demande et à créer votre espace de suivi."}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bureauauditauditcontact__ruban-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditcontact__pied-de-page-1">
          <img className="bureauauditauditcontact__bloc-14" src={svg01bd914e} alt="" aria-hidden="true" />
          <div className="bureauauditauditcontact__bloc-15">
            <div className="bureauauditauditcontact__pied-fin-1">
              <div className="bureauauditauditcontact__filet-1" />
              <div className="bureauauditauditcontact__bloc-16">
                <span className="bureauauditauditcontact__aira-2">{"AIRA"}</span>
                <p className="bureauauditauditcontact__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
              </div>
              <div className="bureauauditauditcontact__menu-1">
                <Link className="bureauauditauditcontact__offres-1" to="/offres">{"Offres"}</Link>
                <Link className="bureauauditauditcontact__travaux-1" to="/travaux">{"Travaux"}</Link>
                <Link className="bureauauditauditcontact__a-propos-1" to="/a-propos">{"À propos"}</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauauditauditcontact__entete-table-1">
          <Link className="bureauauditauditcontact__lien-1" to="/">
            <div className="bureauauditauditcontact__icone-aira-1">
              <div className="bureauauditauditcontact__group-1">
                <img className="bureauauditauditcontact__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
                <div className="bureauauditauditcontact__group-2">
                  <img className="bureauauditauditcontact__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                  <img className="bureauauditauditcontact__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="bureauauditauditcontact__aira-3">{"AIRA"}</span>
          </Link>
          <div className="bureauauditauditcontact__menu-2">
            <Link className="bureauauditauditcontact__offres-2" to="/offres">{"Offres"}</Link>
            <Link className="bureauauditauditcontact__travaux-2" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauauditauditcontact__a-propos-2" to="/a-propos">{"À propos"}</Link>
            <Link className="bureauauditauditcontact__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureauauditauditcontact__lien-2" to="/devis">
            <span className="bureauauditauditcontact__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
      </div>
    </Bureau>
  )
}
