import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import svg014979c2 from '../../assets/svg/pointilles-014979c2.svg'
import svg0cc67d51 from '../../assets/svg/bloc-0cc67d51.svg'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg16463248 from '../../assets/svg/bloc-16463248.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg5ed973d0 from '../../assets/svg/bloc-5ed973d0.svg'
import svg64b0507b from '../../assets/svg/pointilles-64b0507b.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg77b62265 from '../../assets/svg/corps-du-ticket-77b62265.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge3c83876 from '../../assets/svg/pointilles-e3c83876.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import svgf5e953e0 from '../../assets/svg/pointilles-f5e953e0.svg'
import './AideSiteAttente.css'

export default function BureauDevisAideSiteAttente() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/devis/site/proposition', { replace: true }), 2600)
    return () => clearTimeout(t)
  }, [])
  return (
    <Bureau hauteur={1127}>
      <div className="bureaudevisaidesiteattente__racine">
        <div className="bureaudevisaidesiteattente__entete-table-1">
          <Link className="bureaudevisaidesiteattente__lien-1" to="/">
            <div className="bureaudevisaidesiteattente__icone-aira-1">
              <div className="bureaudevisaidesiteattente__group-1">
                <img className="bureaudevisaidesiteattente__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
                <div className="bureaudevisaidesiteattente__group-2">
                  <img className="bureaudevisaidesiteattente__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                  <img className="bureaudevisaidesiteattente__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="bureaudevisaidesiteattente__aira-1">{"AIRA"}</span>
          </Link>
          <div className="bureaudevisaidesiteattente__menu-1">
            <Link className="bureaudevisaidesiteattente__offres-1" to="/offres">{"Offres"}</Link>
            <Link className="bureaudevisaidesiteattente__travaux-1" to="/travaux">{"Travaux"}</Link>
            <Link className="bureaudevisaidesiteattente__a-propos-1" to="/a-propos">{"À propos"}</Link>
            <Link className="bureaudevisaidesiteattente__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureaudevisaidesiteattente__lien-2" to="/devis">
            <span className="bureaudevisaidesiteattente__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
        <div className="bureaudevisaidesiteattente__section-1">
          <div className="bureaudevisaidesiteattente__bloc-1">
            <div className="bureaudevisaidesiteattente__bloc-2">
              <Link className="bureaudevisaidesiteattente__un-site-ou-une-application-1" to="/devis/site">{"‹ Un site ou une application"}</Link>
              <p className="bureaudevisaidesiteattente__demande-de-devis-etape-2-sur-1">{"Demande de devis · Étape 2 sur 3"}</p>
            </div>
            <h2 className="bureaudevisaidesiteattente__decrivez-votre-projet-1">{"Décrivez votre projet."}</h2>
          </div>
          <p className="bureaudevisaidesiteattente__un-instant-votre-liste-arriv-1">{"Un instant, votre liste arrive."}</p>
        </div>
        <div className="bureaudevisaidesiteattente__section-2">
          <div className="bureaudevisaidesiteattente__bloc-3">
            <div className="bureaudevisaidesiteattente__grille-1">
              <div className="bureaudevisaidesiteattente__v-1" />
              <div className="bureaudevisaidesiteattente__v-2" />
              <div className="bureaudevisaidesiteattente__v-3" />
              <div className="bureaudevisaidesiteattente__v-4" />
              <div className="bureaudevisaidesiteattente__v-5" />
              <div className="bureaudevisaidesiteattente__v-6" />
              <div className="bureaudevisaidesiteattente__v-7" />
              <div className="bureaudevisaidesiteattente__v-8" />
              <div className="bureaudevisaidesiteattente__v-9" />
              <div className="bureaudevisaidesiteattente__v-10" />
              <div className="bureaudevisaidesiteattente__v-11" />
              <div className="bureaudevisaidesiteattente__v-12" />
              <div className="bureaudevisaidesiteattente__v-13" />
              <div className="bureaudevisaidesiteattente__v-14" />
              <div className="bureaudevisaidesiteattente__v-15" />
              <div className="bureaudevisaidesiteattente__v-16" />
              <div className="bureaudevisaidesiteattente__v-17" />
              <div className="bureaudevisaidesiteattente__v-18" />
              <div className="bureaudevisaidesiteattente__v-19" />
              <div className="bureaudevisaidesiteattente__v-20" />
              <div className="bureaudevisaidesiteattente__v-21" />
              <div className="bureaudevisaidesiteattente__v-22" />
              <div className="bureaudevisaidesiteattente__v-23" />
              <div className="bureaudevisaidesiteattente__v-24" />
              <div className="bureaudevisaidesiteattente__v-25" />
              <div className="bureaudevisaidesiteattente__v-26" />
              <div className="bureaudevisaidesiteattente__v-27" />
              <div className="bureaudevisaidesiteattente__v-28" />
              <div className="bureaudevisaidesiteattente__v-29" />
              <div className="bureaudevisaidesiteattente__v-30" />
              <div className="bureaudevisaidesiteattente__v-31" />
              <div className="bureaudevisaidesiteattente__v-32" />
              <div className="bureaudevisaidesiteattente__v-33" />
              <div className="bureaudevisaidesiteattente__v-34" />
              <div className="bureaudevisaidesiteattente__h-1" />
              <div className="bureaudevisaidesiteattente__h-2" />
              <div className="bureaudevisaidesiteattente__h-3" />
              <div className="bureaudevisaidesiteattente__h-4" />
              <div className="bureaudevisaidesiteattente__h-5" />
              <div className="bureaudevisaidesiteattente__h-6" />
              <div className="bureaudevisaidesiteattente__h-7" />
              <div className="bureaudevisaidesiteattente__h-8" />
              <div className="bureaudevisaidesiteattente__h-9" />
              <div className="bureaudevisaidesiteattente__h-10" />
              <div className="bureaudevisaidesiteattente__h-11" />
              <div className="bureaudevisaidesiteattente__h-12" />
              <div className="bureaudevisaidesiteattente__h-13" />
              <div className="bureaudevisaidesiteattente__h-14" />
              <div className="bureaudevisaidesiteattente__h-15" />
            </div>
            <div className="bureaudevisaidesiteattente__bloc-4">
              <div className="bureaudevisaidesiteattente__bloc-5">
                <div className="bureaudevisaidesiteattente__bloc-6">
                  <div className="bureaudevisaidesiteattente__feuille-1">
                    <div className="bureaudevisaidesiteattente__bloc-7">
                      <p className="bureaudevisaidesiteattente__un-instant-1">{"— Un instant —"}</p>
                      <h2 className="bureaudevisaidesiteattente__l-ia-prepare-votre-liste-1">{"L’IA prépare votre liste."}</h2>
                      <img className="bureaudevisaidesiteattente__bloc-8" src={svg0cc67d51} alt="" aria-hidden="true" />
                      <div className="bureaudevisaidesiteattente__bloc-9">
                        <img className="bureaudevisaidesiteattente__bloc-10" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaidesiteattente__lecture-de-votre-description-1">{"Lecture de votre description"}</p>
                      </div>
                      <div className="bureaudevisaidesiteattente__bloc-11">
                        <img className="bureaudevisaidesiteattente__bloc-12" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaidesiteattente__recherche-des-pages-utiles-1">{"Recherche des pages utiles"}</p>
                      </div>
                      <div className="bureaudevisaidesiteattente__bloc-13">
                        <img className="bureaudevisaidesiteattente__bloc-14" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaidesiteattente__preparation-de-la-liste-1">{"Préparation de la liste"}</p>
                      </div>
                      <p className="bureaudevisaidesiteattente__vous-pourrez-modifier-la-lis-1">{"Vous pourrez modifier la liste ensuite."}</p>
                    </div>
                    <div className="bureaudevisaidesiteattente__ruban-1" />
                    <div className="bureaudevisaidesiteattente__ruban-2" />
                  </div>
                </div>
                <div className="bureaudevisaidesiteattente__bloc-15">
                  <div className="bureaudevisaidesiteattente__bloc-16">
                    <div className="bureaudevisaidesiteattente__ticket-1">
                      <img className="bureaudevisaidesiteattente__corps-du-ticket-1" src={svg77b62265} alt="" aria-hidden="true" />
                      <div className="bureaudevisaidesiteattente__bloc-17">
                        <div className="bureaudevisaidesiteattente__bloc-18">
                          <img className="bureaudevisaidesiteattente__pointilles-1" src={svg64b0507b} alt="" aria-hidden="true" />
                          <span className="bureaudevisaidesiteattente__aira-2">{"AIRA"}</span>
                          <p className="bureaudevisaidesiteattente__votre-prix-avant-vos-coordon-1">{"Votre prix avant vos coordonnées"}</p>
                        </div>
                        <div className="bureaudevisaidesiteattente__bloc-19">
                          <h2 className="bureaudevisaidesiteattente__un-prix-fixe-annonce-tout-de-1">{"Un prix fixe,"}<br />{"annoncé tout de suite."}</h2>
                          <div className="bureaudevisaidesiteattente__bloc-20">
                            <div className="bureaudevisaidesiteattente__bloc-21">
                              <p className="bureaudevisaidesiteattente__maquettes-de-site-1">{"Maquettes de site"}</p>
                              <img className="bureaudevisaidesiteattente__pointilles-2" src={svg014979c2} alt="" aria-hidden="true" />
                              <p className="bureaudevisaidesiteattente__des-150-000-1">{"Dès 150 000"}</p>
                            </div>
                            <div className="bureaudevisaidesiteattente__bloc-22">
                              <p className="bureaudevisaidesiteattente__maquettes-d-application-1">{"Maquettes d’application"}</p>
                              <img className="bureaudevisaidesiteattente__pointilles-3" src={svge3c83876} alt="" aria-hidden="true" />
                              <p className="bureaudevisaidesiteattente__des-200-000-1">{"Dès 200 000"}</p>
                            </div>
                            <div className="bureaudevisaidesiteattente__bloc-23">
                              <p className="bureaudevisaidesiteattente__audit-ux-express-1">{"Audit UX express"}</p>
                              <img className="bureaudevisaidesiteattente__pointilles-4" src={svgf5e953e0} alt="" aria-hidden="true" />
                              <p className="bureaudevisaidesiteattente__200-000-1">{"200 000"}</p>
                            </div>
                          </div>
                          <p className="bureaudevisaidesiteattente__devis-en-moins-de-3-minutes--1">{"Devis en moins de 3 minutes. Vous pouvez aussi nous écrire sur WhatsApp à tout moment."}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bureaudevisaidesiteattente__ruban-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureaudevisaidesiteattente__pied-de-page-1">
          <img className="bureaudevisaidesiteattente__bloc-24" src={svg16463248} alt="" aria-hidden="true" />
          <div className="bureaudevisaidesiteattente__bloc-25">
            <div className="bureaudevisaidesiteattente__pied-fin-1">
              <div className="bureaudevisaidesiteattente__filet-1" />
              <div className="bureaudevisaidesiteattente__bloc-26">
                <span className="bureaudevisaidesiteattente__aira-3">{"AIRA"}</span>
                <p className="bureaudevisaidesiteattente__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
              </div>
              <div className="bureaudevisaidesiteattente__menu-2">
                <Link className="bureaudevisaidesiteattente__offres-2" to="/offres">{"Offres"}</Link>
                <Link className="bureaudevisaidesiteattente__travaux-2" to="/travaux">{"Travaux"}</Link>
                <Link className="bureaudevisaidesiteattente__a-propos-2" to="/a-propos">{"À propos"}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
