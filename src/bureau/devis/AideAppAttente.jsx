import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import svg014979c2 from '../../assets/svg/pointilles-014979c2.svg'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg29b18d0d from '../../assets/svg/bloc-29b18d0d.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg5ed973d0 from '../../assets/svg/bloc-5ed973d0.svg'
import svg64b0507b from '../../assets/svg/pointilles-64b0507b.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg7aacb5f8 from '../../assets/svg/corps-du-ticket-7aacb5f8.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge3c83876 from '../../assets/svg/pointilles-e3c83876.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import svgf5e953e0 from '../../assets/svg/pointilles-f5e953e0.svg'
import svgf65f258e from '../../assets/svg/bloc-f65f258e.svg'
import './AideAppAttente.css'

export default function BureauDevisAideAppAttente() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/devis/application/proposition', { replace: true }), 2600)
    return () => clearTimeout(t)
  }, [])
  return (
    <Bureau hauteur={1127}>
      <div className="bureaudevisaideappattente__racine">
        <div className="bureaudevisaideappattente__entete-table-1">
          <Link className="bureaudevisaideappattente__lien-1" to="/">
            <div className="bureaudevisaideappattente__icone-aira-1">
              <div className="bureaudevisaideappattente__group-1">
                <img className="bureaudevisaideappattente__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
                <div className="bureaudevisaideappattente__group-2">
                  <img className="bureaudevisaideappattente__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                  <img className="bureaudevisaideappattente__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="bureaudevisaideappattente__aira-1">{"AIRA"}</span>
          </Link>
          <div className="bureaudevisaideappattente__menu-1">
            <Link className="bureaudevisaideappattente__offres-1" to="/offres">{"Offres"}</Link>
            <Link className="bureaudevisaideappattente__travaux-1" to="/travaux">{"Travaux"}</Link>
            <Link className="bureaudevisaideappattente__a-propos-1" to="/a-propos">{"À propos"}</Link>
            <Link className="bureaudevisaideappattente__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureaudevisaideappattente__lien-2" to="/devis">
            <span className="bureaudevisaideappattente__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
        <div className="bureaudevisaideappattente__section-1">
          <div className="bureaudevisaideappattente__bloc-1">
            <div className="bureaudevisaideappattente__bloc-2">
              <Link className="bureaudevisaideappattente__un-site-ou-une-application-1" to="/devis/application">{"‹ Un site ou une application"}</Link>
              <p className="bureaudevisaideappattente__demande-de-devis-etape-2-sur-1">{"Demande de devis · Étape 2 sur 3"}</p>
            </div>
            <h2 className="bureaudevisaideappattente__decrivez-votre-projet-1">{"Décrivez votre projet."}</h2>
          </div>
          <p className="bureaudevisaideappattente__un-instant-votre-liste-arriv-1">{"Un instant, votre liste arrive."}</p>
        </div>
        <div className="bureaudevisaideappattente__section-2">
          <div className="bureaudevisaideappattente__bloc-3">
            <div className="bureaudevisaideappattente__grille-1">
              <div className="bureaudevisaideappattente__v-1" />
              <div className="bureaudevisaideappattente__v-2" />
              <div className="bureaudevisaideappattente__v-3" />
              <div className="bureaudevisaideappattente__v-4" />
              <div className="bureaudevisaideappattente__v-5" />
              <div className="bureaudevisaideappattente__v-6" />
              <div className="bureaudevisaideappattente__v-7" />
              <div className="bureaudevisaideappattente__v-8" />
              <div className="bureaudevisaideappattente__v-9" />
              <div className="bureaudevisaideappattente__v-10" />
              <div className="bureaudevisaideappattente__v-11" />
              <div className="bureaudevisaideappattente__v-12" />
              <div className="bureaudevisaideappattente__v-13" />
              <div className="bureaudevisaideappattente__v-14" />
              <div className="bureaudevisaideappattente__v-15" />
              <div className="bureaudevisaideappattente__v-16" />
              <div className="bureaudevisaideappattente__v-17" />
              <div className="bureaudevisaideappattente__v-18" />
              <div className="bureaudevisaideappattente__v-19" />
              <div className="bureaudevisaideappattente__v-20" />
              <div className="bureaudevisaideappattente__v-21" />
              <div className="bureaudevisaideappattente__v-22" />
              <div className="bureaudevisaideappattente__v-23" />
              <div className="bureaudevisaideappattente__v-24" />
              <div className="bureaudevisaideappattente__v-25" />
              <div className="bureaudevisaideappattente__v-26" />
              <div className="bureaudevisaideappattente__v-27" />
              <div className="bureaudevisaideappattente__v-28" />
              <div className="bureaudevisaideappattente__v-29" />
              <div className="bureaudevisaideappattente__v-30" />
              <div className="bureaudevisaideappattente__v-31" />
              <div className="bureaudevisaideappattente__v-32" />
              <div className="bureaudevisaideappattente__v-33" />
              <div className="bureaudevisaideappattente__v-34" />
              <div className="bureaudevisaideappattente__h-1" />
              <div className="bureaudevisaideappattente__h-2" />
              <div className="bureaudevisaideappattente__h-3" />
              <div className="bureaudevisaideappattente__h-4" />
              <div className="bureaudevisaideappattente__h-5" />
              <div className="bureaudevisaideappattente__h-6" />
              <div className="bureaudevisaideappattente__h-7" />
              <div className="bureaudevisaideappattente__h-8" />
              <div className="bureaudevisaideappattente__h-9" />
              <div className="bureaudevisaideappattente__h-10" />
              <div className="bureaudevisaideappattente__h-11" />
              <div className="bureaudevisaideappattente__h-12" />
              <div className="bureaudevisaideappattente__h-13" />
              <div className="bureaudevisaideappattente__h-14" />
              <div className="bureaudevisaideappattente__h-15" />
            </div>
            <div className="bureaudevisaideappattente__bloc-4">
              <div className="bureaudevisaideappattente__bloc-5">
                <div className="bureaudevisaideappattente__bloc-6">
                  <div className="bureaudevisaideappattente__feuille-1">
                    <div className="bureaudevisaideappattente__bloc-7">
                      <p className="bureaudevisaideappattente__un-instant-1">{"— Un instant —"}</p>
                      <h2 className="bureaudevisaideappattente__l-ia-prepare-votre-liste-1">{"L’IA prépare votre liste."}</h2>
                      <img className="bureaudevisaideappattente__bloc-8" src={svg29b18d0d} alt="" aria-hidden="true" />
                      <div className="bureaudevisaideappattente__bloc-9">
                        <img className="bureaudevisaideappattente__bloc-10" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaideappattente__lecture-de-votre-description-1">{"Lecture de votre description"}</p>
                      </div>
                      <div className="bureaudevisaideappattente__bloc-11">
                        <img className="bureaudevisaideappattente__bloc-12" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaideappattente__recherche-des-ecrans-utiles-1">{"Recherche des écrans utiles"}</p>
                      </div>
                      <div className="bureaudevisaideappattente__bloc-13">
                        <img className="bureaudevisaideappattente__bloc-14" src={svg5ed973d0} alt="" aria-hidden="true" />
                        <p className="bureaudevisaideappattente__preparation-de-la-liste-1">{"Préparation de la liste"}</p>
                      </div>
                      <p className="bureaudevisaideappattente__vous-pourrez-modifier-la-lis-1">{"Vous pourrez modifier la liste ensuite."}</p>
                    </div>
                    <div className="bureaudevisaideappattente__ruban-1" />
                    <div className="bureaudevisaideappattente__ruban-2" />
                  </div>
                </div>
                <div className="bureaudevisaideappattente__bloc-15">
                  <div className="bureaudevisaideappattente__bloc-16">
                    <div className="bureaudevisaideappattente__ticket-1">
                      <img className="bureaudevisaideappattente__corps-du-ticket-1" src={svg7aacb5f8} alt="" aria-hidden="true" />
                      <div className="bureaudevisaideappattente__bloc-17">
                        <div className="bureaudevisaideappattente__bloc-18">
                          <img className="bureaudevisaideappattente__pointilles-1" src={svg64b0507b} alt="" aria-hidden="true" />
                          <span className="bureaudevisaideappattente__aira-2">{"AIRA"}</span>
                          <p className="bureaudevisaideappattente__votre-prix-avant-vos-coordon-1">{"Votre prix avant vos coordonnées"}</p>
                        </div>
                        <div className="bureaudevisaideappattente__bloc-19">
                          <h2 className="bureaudevisaideappattente__un-prix-fixe-annonce-tout-de-1">{"Un prix fixe,"}<br />{"annoncé tout de suite."}</h2>
                          <div className="bureaudevisaideappattente__bloc-20">
                            <div className="bureaudevisaideappattente__bloc-21">
                              <p className="bureaudevisaideappattente__maquettes-de-site-1">{"Maquettes de site"}</p>
                              <img className="bureaudevisaideappattente__pointilles-2" src={svg014979c2} alt="" aria-hidden="true" />
                              <p className="bureaudevisaideappattente__des-150-000-1">{"Dès 150 000"}</p>
                            </div>
                            <div className="bureaudevisaideappattente__bloc-22">
                              <p className="bureaudevisaideappattente__maquettes-d-application-1">{"Maquettes d’application"}</p>
                              <img className="bureaudevisaideappattente__pointilles-3" src={svge3c83876} alt="" aria-hidden="true" />
                              <p className="bureaudevisaideappattente__des-200-000-1">{"Dès 200 000"}</p>
                            </div>
                            <div className="bureaudevisaideappattente__bloc-23">
                              <p className="bureaudevisaideappattente__audit-ux-express-1">{"Audit UX express"}</p>
                              <img className="bureaudevisaideappattente__pointilles-4" src={svgf5e953e0} alt="" aria-hidden="true" />
                              <p className="bureaudevisaideappattente__200-000-1">{"200 000"}</p>
                            </div>
                          </div>
                          <p className="bureaudevisaideappattente__devis-en-moins-de-3-minutes--1">{"Devis en moins de 3 minutes. Vous pouvez aussi nous écrire sur WhatsApp à tout moment."}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bureaudevisaideappattente__ruban-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureaudevisaideappattente__pied-de-page-1">
          <img className="bureaudevisaideappattente__bloc-24" src={svgf65f258e} alt="" aria-hidden="true" />
          <div className="bureaudevisaideappattente__bloc-25">
            <div className="bureaudevisaideappattente__pied-fin-1">
              <div className="bureaudevisaideappattente__filet-1" />
              <div className="bureaudevisaideappattente__bloc-26">
                <span className="bureaudevisaideappattente__aira-3">{"AIRA"}</span>
                <p className="bureaudevisaideappattente__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
              </div>
              <div className="bureaudevisaideappattente__menu-2">
                <Link className="bureaudevisaideappattente__offres-2" to="/offres">{"Offres"}</Link>
                <Link className="bureaudevisaideappattente__travaux-2" to="/travaux">{"Travaux"}</Link>
                <Link className="bureaudevisaideappattente__a-propos-2" to="/a-propos">{"À propos"}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
