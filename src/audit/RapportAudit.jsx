import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg16ab9062 from '../assets/svg/trait-en-vague-16ab9062.svg'
import svg1cbf8675 from '../assets/svg/vector-1cbf8675.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './RapportAudit.css'
import { retourSur } from '../retour.js'

export default function RapportAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const ecouter = () => {
    const s = window.speechSynthesis
    if (!s) return
    s.cancel()
    const t = new SpeechSynthesisUtterance(document.querySelector('main')?.innerText.slice(0, 700) ?? '')
    t.lang = 'fr-FR'
    s.speak(t)
  }
  return (
    <main className="rapportaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="rapportaudit__section-1">
        <p className="rapportaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="rapportaudit__espace-1" aria-hidden="true" />
        <h2 className="rapportaudit__votre-rapport-1">{"Votre"}<br />{"rapport."}</h2>
        <img className="rapportaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="rapportaudit__espace-2" aria-hidden="true" />
        <p className="rapportaudit__application-de-commande-de-r-1">{"Application de commande de repas."}<br />{"Tâche vérifiée : commander un plat, sur téléphone."}</p>
        <div className="rapportaudit__espace-3" aria-hidden="true" />
        <h3 className="rapportaudit__la-commande-risque-de-s-arre-1">{"La commande risque de s’arrêter à l’adresse."}</h3>
      </div>
      <div className="rapportaudit__vague-de-section-1">
        <img className="rapportaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="rapportaudit__section-2">
        <h2 className="rapportaudit__le-parcours-en-un-coup-d-il-1">{"Le parcours en un coup d’œil."}</h2>
        <div className="rapportaudit__espace-4" aria-hidden="true" />
        <div className="rapportaudit__liste-1">
          <div className="rapportaudit__etape-1-choisir-un-plat-1">
            <div className="rapportaudit__pastille-1">
              <p className="rapportaudit__x-1">{"✓"}</p>
            </div>
            <div className="rapportaudit__texte-1">
              <p className="rapportaudit__1-choisir-un-plat-1">{"1. Choisir un plat"}</p>
              <p className="rapportaudit__ca-marche-bien-1">{"Ça marche bien"}</p>
            </div>
          </div>
          <div className="rapportaudit__etape-2-donner-son-adresse-1">
            <div className="rapportaudit__pastille-2">
              <p className="rapportaudit__x-2">{"✕"}</p>
            </div>
            <div className="rapportaudit__texte-2">
              <p className="rapportaudit__2-donner-son-adresse-1">{"2. Donner son adresse"}</p>
              <p className="rapportaudit__bloquant-1">{"Bloquant"}</p>
            </div>
          </div>
          <div className="rapportaudit__etape-3-laisser-son-numero-1">
            <div className="rapportaudit__pastille-3">
              <p className="rapportaudit__x-3">{"!"}</p>
            </div>
            <div className="rapportaudit__texte-3">
              <p className="rapportaudit__3-laisser-son-numero-1">{"3. Laisser son numéro"}</p>
              <p className="rapportaudit__important-1">{"Important"}</p>
            </div>
          </div>
        </div>
        <div className="rapportaudit__espace-5" aria-hidden="true" />
        <p className="rapportaudit__point-fort-le-plat-et-son-pr-1">{"Point fort : le plat et son prix se voient tout de suite."}</p>
      </div>
      <div className="rapportaudit__vague-de-section-2">
        <img className="rapportaudit__vector-2" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="rapportaudit__probleme-1-1">
        <p className="rapportaudit__probleme-1-bloquant-1">{"Problème 1 · Bloquant"}</p>
        <div className="rapportaudit__espace-6" aria-hidden="true" />
        <h2 className="rapportaudit__le-bouton-est-cache-1">{"Le bouton est caché."}</h2>
        <div className="rapportaudit__espace-7" aria-hidden="true" />
        <p className="rapportaudit__quand-on-ecrit-son-adresse-l-1">{"Quand on écrit son adresse, le clavier recouvre « Continuer »."}</p>
        <div className="rapportaudit__espace-8" aria-hidden="true" />
        <div className="rapportaudit__avant-ou-apres-1">
          <div className="rapportaudit__choix-avant-apres-1">
            <div className="rapportaudit__onglet-avant-1">
              <p className="rapportaudit__avant-1">{"Avant"}</p>
            </div>
            <div className="rapportaudit__onglet-apres-1">
              <p className="rapportaudit__apres-1">{"Après"}</p>
            </div>
          </div>
          <div className="rapportaudit__ecran-avant-1">
            <div className="rapportaudit__haut-1">
              <div className="rapportaudit__titre-1">
                <p className="rapportaudit__votre-commande-1">{"‹  Votre commande"}</p>
                <p className="rapportaudit__etape-2-sur-3-1">{"Étape 2 sur 3"}</p>
              </div>
              <div className="rapportaudit__barre-1">
                <div className="rapportaudit__rectangle-1" />
              </div>
              <div className="rapportaudit__plat-1">
                <div className="rapportaudit__ligne-1">
                  <p className="rapportaudit__thieboudienne-1-1">{"Thiéboudienne × 1"}</p>
                  <p className="rapportaudit__2-500-fcfa-1">{"2 500 FCFA"}</p>
                </div>
              </div>
              <div className="rapportaudit__champ-1">
                <p className="rapportaudit__adresse-de-livraison-1">{"Adresse de livraison"}</p>
                <div className="rapportaudit__zone-1">
                  <p className="rapportaudit__rue-10-porte-24-1">{"Rue 10, porte 24|"}</p>
                </div>
              </div>
            </div>
            <div className="rapportaudit__bas-1">
              <div className="rapportaudit__zone-reperee-1">
                <p className="rapportaudit__continuer-est-dessous-1">{"« Continuer » est dessous"}</p>
                <div className="rapportaudit__clavier-1">
                  <div className="rapportaudit__touches-1">
                    <div className="rapportaudit__touche-1">
                      <p className="rapportaudit__a-1">{"A"}</p>
                    </div>
                    <div className="rapportaudit__touche-2">
                      <p className="rapportaudit__z-1">{"Z"}</p>
                    </div>
                    <div className="rapportaudit__touche-3">
                      <p className="rapportaudit__e-1">{"E"}</p>
                    </div>
                    <div className="rapportaudit__touche-4">
                      <p className="rapportaudit__r-1">{"R"}</p>
                    </div>
                    <div className="rapportaudit__touche-5">
                      <p className="rapportaudit__t-1">{"T"}</p>
                    </div>
                    <div className="rapportaudit__touche-6">
                      <p className="rapportaudit__y-1">{"Y"}</p>
                    </div>
                    <div className="rapportaudit__touche-7">
                      <p className="rapportaudit__u-1">{"U"}</p>
                    </div>
                    <div className="rapportaudit__touche-8">
                      <p className="rapportaudit__i-1">{"I"}</p>
                    </div>
                    <div className="rapportaudit__touche-9">
                      <p className="rapportaudit__o-1">{"O"}</p>
                    </div>
                    <div className="rapportaudit__touche-10">
                      <p className="rapportaudit__p-1">{"P"}</p>
                    </div>
                  </div>
                  <div className="rapportaudit__touches-2">
                    <div className="rapportaudit__touche-11">
                      <p className="rapportaudit__q-1">{"Q"}</p>
                    </div>
                    <div className="rapportaudit__touche-12">
                      <p className="rapportaudit__s-1">{"S"}</p>
                    </div>
                    <div className="rapportaudit__touche-13">
                      <p className="rapportaudit__d-1">{"D"}</p>
                    </div>
                    <div className="rapportaudit__touche-14">
                      <p className="rapportaudit__f-1">{"F"}</p>
                    </div>
                    <div className="rapportaudit__touche-15">
                      <p className="rapportaudit__g-1">{"G"}</p>
                    </div>
                    <div className="rapportaudit__touche-16">
                      <p className="rapportaudit__h-1">{"H"}</p>
                    </div>
                    <div className="rapportaudit__touche-17">
                      <p className="rapportaudit__j-1">{"J"}</p>
                    </div>
                    <div className="rapportaudit__touche-18">
                      <p className="rapportaudit__k-1">{"K"}</p>
                    </div>
                    <div className="rapportaudit__touche-19">
                      <p className="rapportaudit__l-1">{"L"}</p>
                    </div>
                    <div className="rapportaudit__touche-20">
                      <p className="rapportaudit__m-1">{"M"}</p>
                    </div>
                  </div>
                  <div className="rapportaudit__touches-3">
                    <div className="rapportaudit__touche-21">
                      <p className="rapportaudit__w-1">{"W"}</p>
                    </div>
                    <div className="rapportaudit__touche-22">
                      <p className="rapportaudit__x-4">{"X"}</p>
                    </div>
                    <div className="rapportaudit__touche-23">
                      <p className="rapportaudit__c-1">{"C"}</p>
                    </div>
                    <div className="rapportaudit__touche-24">
                      <p className="rapportaudit__v-1">{"V"}</p>
                    </div>
                    <div className="rapportaudit__touche-25">
                      <p className="rapportaudit__b-1">{"B"}</p>
                    </div>
                    <div className="rapportaudit__touche-26">
                      <p className="rapportaudit__n-1">{"N"}</p>
                    </div>
                  </div>
                  <div className="rapportaudit__rectangle-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="rapportaudit__espace-9" aria-hidden="true" />
        <div className="rapportaudit__filet-1" />
        <div className="rapportaudit__espace-10" aria-hidden="true" />
        <p className="rapportaudit__pourquoi-c-est-un-probleme-1">{"Pourquoi c’est un problème"}</p>
        <div className="rapportaudit__espace-11" aria-hidden="true" />
        <p className="rapportaudit__la-personne-ne-voit-plus-com-1">{"La personne ne voit plus comment avancer. Elle peut croire que l’application est bloquée et abandonner."}</p>
        <div className="rapportaudit__espace-12" aria-hidden="true" />
        <p className="rapportaudit__notre-conseil-1">{"Notre conseil"}</p>
        <div className="rapportaudit__espace-13" aria-hidden="true" />
        <p className="rapportaudit__garder-continuer-visible-jus-1">{"Garder « Continuer » visible, juste au-dessus du clavier."}</p>
        <div className="rapportaudit__espace-14" aria-hidden="true" />
        <div className="rapportaudit__critere-developpeurs-1">
          <p className="rapportaudit__pour-vos-developpeurs-c-est--1">{"Pour vos développeurs : c’est corrigé quand…"}</p>
          <p className="rapportaudit__sur-un-petit-telephone-clavi-1">{"Sur un petit téléphone, clavier ouvert, on peut toucher « Continuer » sans fermer le clavier."}</p>
        </div>
      </div>
      <div className="rapportaudit__vague-de-section-3">
        <img className="rapportaudit__vector-3" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="rapportaudit__probleme-2-1">
        <p className="rapportaudit__probleme-2-important-1">{"Problème 2 · Important"}</p>
        <div className="rapportaudit__espace-15" aria-hidden="true" />
        <h2 className="rapportaudit__le-prix-arrive-trop-tard-1">{"Le prix arrive"}<br />{"trop tard."}</h2>
        <div className="rapportaudit__espace-16" aria-hidden="true" />
        <p className="rapportaudit__on-demande-le-numero-avant-d-1">{"On demande le numéro avant de montrer le total."}</p>
        <div className="rapportaudit__espace-17" aria-hidden="true" />
        <div className="rapportaudit__ecran-probleme-2-1">
          <div className="rapportaudit__haut-2">
            <div className="rapportaudit__titre-2">
              <p className="rapportaudit__votre-commande-2">{"‹  Votre commande"}</p>
              <p className="rapportaudit__etape-3-sur-3-1">{"Étape 3 sur 3"}</p>
            </div>
            <div className="rapportaudit__barre-2">
              <div className="rapportaudit__rectangle-3" />
            </div>
            <div className="rapportaudit__plat-2">
              <div className="rapportaudit__ligne-2">
                <p className="rapportaudit__thieboudienne-1-2">{"Thiéboudienne × 1"}</p>
                <p className="rapportaudit__2-500-fcfa-2">{"2 500 FCFA"}</p>
              </div>
            </div>
            <div className="rapportaudit__champ-2">
              <p className="rapportaudit__prenom-1">{"Prénom"}</p>
              <div className="rapportaudit__zone-2">
                <p className="rapportaudit__awa-1">{"Awa"}</p>
              </div>
            </div>
            <div className="rapportaudit__champ-3">
              <p className="rapportaudit__numero-de-telephone-1">{"Numéro de téléphone"}</p>
              <div className="rapportaudit__zone-3">
                <p className="rapportaudit__77-000-00-00-1">{"77 000 00 00"}</p>
              </div>
            </div>
            <div className="rapportaudit__zone-reperee-2">
              <div className="rapportaudit__ligne-3">
                <p className="rapportaudit__livraison-1">{"Livraison"}</p>
                <p className="rapportaudit__affichee-a-la-fin-1">{"affichée à la fin"}</p>
              </div>
              <div className="rapportaudit__ligne-4">
                <p className="rapportaudit__total-1">{"Total"}</p>
                <p className="rapportaudit__x-5">{"?"}</p>
              </div>
            </div>
          </div>
          <div className="rapportaudit__bas-2">
            <div className="rapportaudit__bouton-1">
              <p className="rapportaudit__continuer-1">{"Continuer"}</p>
            </div>
          </div>
        </div>
        <div className="rapportaudit__espace-18" aria-hidden="true" />
        <div className="rapportaudit__filet-2" />
        <div className="rapportaudit__espace-19" aria-hidden="true" />
        <p className="rapportaudit__pourquoi-c-est-un-probleme-2">{"Pourquoi c’est un problème"}</p>
        <div className="rapportaudit__espace-20" aria-hidden="true" />
        <p className="rapportaudit__la-personne-ne-sait-pas-comb-1">{"La personne ne sait pas combien elle va payer. Elle peut hésiter à laisser son numéro."}</p>
        <div className="rapportaudit__espace-21" aria-hidden="true" />
        <p className="rapportaudit__notre-conseil-2">{"Notre conseil"}</p>
        <div className="rapportaudit__espace-22" aria-hidden="true" />
        <p className="rapportaudit__afficher-la-livraison-et-le--1">{"Afficher la livraison et le total avant de demander le numéro."}</p>
        <div className="rapportaudit__espace-23" aria-hidden="true" />
        <div className="rapportaudit__critere-developpeurs-2">
          <p className="rapportaudit__pour-vos-developpeurs-c-est--2">{"Pour vos développeurs : c’est corrigé quand…"}</p>
          <p className="rapportaudit__le-total-livraison-comprise--1">{"Le total, livraison comprise, est visible avant le premier champ personnel."}</p>
        </div>
      </div>
      <div className="rapportaudit__vague-de-section-4">
        <img className="rapportaudit__vector-4" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="rapportaudit__section-3">
        <h2 className="rapportaudit__votre-plan-d-action-1">{"Votre plan d’action."}</h2>
        <div className="rapportaudit__espace-24" aria-hidden="true" />
        <div className="rapportaudit__liste-2">
          <div className="rapportaudit__plan-1-1">
            <h2 className="rapportaudit__1-1">{"1"}</h2>
            <div className="rapportaudit__texte-4">
              <p className="rapportaudit__a-corriger-en-premier-1">{"À corriger en premier"}</p>
              <p className="rapportaudit__garder-continuer-visible-1">{"Garder « Continuer » visible"}</p>
            </div>
          </div>
          <div className="rapportaudit__plan-2-1">
            <h2 className="rapportaudit__2-1">{"2"}</h2>
            <div className="rapportaudit__texte-5">
              <p className="rapportaudit__ensuite-1">{"Ensuite"}</p>
              <p className="rapportaudit__montrer-le-total-plus-tot-1">{"Montrer le total plus tôt"}</p>
            </div>
          </div>
        </div>
        <div className="rapportaudit__espace-25" aria-hidden="true" />
        <DetailCentre className="rapportaudit__detail-comment-nous-avons-ju-1" titre="Comment nous avons jugé" contenu={"Nous suivons la tâche étape par étape et notons ce qui gêne.\nBloquant : la personne risque de ne pas pouvoir continuer.\nImportant : elle peut continuer, mais risque d’hésiter ou d’abandonner."} />
        <div className="rapportaudit__espace-26" aria-hidden="true" />
        <p className="rapportaudit__c-est-notre-avis-pas-un-test-1">{"C’est notre avis, pas un test avec des utilisateurs."}</p>
      </div>
      <div className="rapportaudit__explications-1">
        <h2 className="rapportaudit__besoin-d-explications-1">{"Besoin d’explications ?"}</h2>
        <div className="rapportaudit__espace-27" aria-hidden="true" />
        <div className="rapportaudit__explication-vocale-1">
          <div className="rapportaudit__audit-ecoute-vocale-1">
            <Bouton className="rapportaudit__bouton-vocal-1" contour onClick={() => ecouter()}>{"Écouter l’explication (vocal)"}</Bouton>
          </div>
        </div>
        <div className="rapportaudit__espace-28" aria-hidden="true" />
        <Bouton className="rapportaudit__bouton-poser-mes-questions-1" contour onClick={() => navigate('/audit/questions')}>{"Poser mes questions"}</Bouton>
        <div className="rapportaudit__espace-29" aria-hidden="true" />
        <p className="rapportaudit__une-seule-serie-de-questions-1">{"Une seule série de questions, sous 7 jours."}</p>
      </div>
      <div className="rapportaudit__vague-de-section-5">
        <img className="rapportaudit__vector-5" src={svg1cbf8675} alt="" aria-hidden="true" />
      </div>
      <div className="rapportaudit__pied-de-page-1">
        <h2 className="rapportaudit__on-corrige-avec-vous-1">{"On corrige"}<br />{"avec vous ?"}</h2>
        <img className="rapportaudit__trait-en-vague-2" src={svg16ab9062} alt="" aria-hidden="true" />
        <div className="rapportaudit__espace-30" aria-hidden="true" />
        <Bouton className="rapportaudit__bouton-faire-corriger-par-ai-1" onClick={() => navigate('/audit/corriger')}>{"Faire corriger par AIRA"}</Bouton>
        <div className="rapportaudit__espace-31" aria-hidden="true" />
        <span className="rapportaudit__aira-1">{"AIRA"}</span>
        <div className="rapportaudit__espace-32" aria-hidden="true" />
        <p className="rapportaudit__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
      </div>
      <div className="rapportaudit__barre-fixe-1">
        <Bouton className="rapportaudit__bouton-continuer-1" onClick={() => navigate('/audit/corriger')}>{"Faire corriger par AIRA"}</Bouton>
      </div>
    </main>
  )
}
