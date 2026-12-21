import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import AvantApres from './AvantApres.jsx'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg16ab9062 from '../assets/svg/trait-en-vague-16ab9062.svg'
import svg1cbf8675 from '../assets/svg/vector-1cbf8675.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './ExempleRapport.css'
import { retourSur } from '../retour.js'

export default function ExempleRapport({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const demander = () => navigate('/audit/produit')
  return (
    <main className="exemplerapport__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="exemplerapport__section-1">
        <div className="exemplerapport__espace-1" aria-hidden="true" />
        <h2 className="exemplerapport__exemple-de-rapport-1">{"Exemple de"}<br />{"rapport."}</h2>
        <img className="exemplerapport__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="exemplerapport__espace-2" aria-hidden="true" />
        <p className="exemplerapport__application-de-commande-de-r-1">{"Application de commande de repas."}<br />{"Tâche vérifiée : commander un plat, sur téléphone."}</p>
        <div className="exemplerapport__espace-3" aria-hidden="true" />
        <h3 className="exemplerapport__la-commande-risque-de-s-arre-1">{"La commande risque de s’arrêter à l’adresse."}</h3>
      </div>
      <div className="exemplerapport__vague-de-section-1">
        <img className="exemplerapport__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="exemplerapport__section-2">
        <h2 className="exemplerapport__le-parcours-en-un-coup-d-il-1">{"Le parcours en un coup d’œil."}</h2>
        <div className="exemplerapport__espace-4" aria-hidden="true" />
        <div className="exemplerapport__liste-1">
          <div className="exemplerapport__etape-1-choisir-un-plat-1">
            <div className="exemplerapport__pastille-1">
              <p className="exemplerapport__x-1">{"✓"}</p>
            </div>
            <div className="exemplerapport__texte-1">
              <p className="exemplerapport__1-choisir-un-plat-1">{"1. Choisir un plat"}</p>
              <p className="exemplerapport__ca-marche-bien-1">{"Ça marche bien"}</p>
            </div>
          </div>
          <div className="exemplerapport__etape-2-donner-son-adresse-1">
            <div className="exemplerapport__pastille-2">
              <p className="exemplerapport__x-2">{"✕"}</p>
            </div>
            <div className="exemplerapport__texte-2">
              <p className="exemplerapport__2-donner-son-adresse-1">{"2. Donner son adresse"}</p>
              <p className="exemplerapport__bloquant-1">{"Bloquant"}</p>
            </div>
          </div>
          <div className="exemplerapport__etape-3-laisser-son-numero-1">
            <div className="exemplerapport__pastille-3">
              <p className="exemplerapport__x-3">{"!"}</p>
            </div>
            <div className="exemplerapport__texte-3">
              <p className="exemplerapport__3-laisser-son-numero-1">{"3. Laisser son numéro"}</p>
              <p className="exemplerapport__important-1">{"Important"}</p>
            </div>
          </div>
        </div>
        <div className="exemplerapport__espace-5" aria-hidden="true" />
        <p className="exemplerapport__point-fort-le-plat-et-son-pr-1">{"Point fort : le plat et son prix se voient tout de suite."}</p>
      </div>
      <div className="exemplerapport__vague-de-section-2">
        <img className="exemplerapport__vector-2" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="exemplerapport__probleme-1-1">
        <p className="exemplerapport__probleme-1-bloquant-1">{"Problème 1 · Bloquant"}</p>
        <div className="exemplerapport__espace-6" aria-hidden="true" />
        <h2 className="exemplerapport__le-bouton-est-cache-1">{"Le bouton est caché."}</h2>
        <div className="exemplerapport__espace-7" aria-hidden="true" />
        <p className="exemplerapport__quand-on-ecrit-son-adresse-l-1">{"Quand on écrit son adresse, le clavier recouvre « Continuer »."}</p>
        <div className="exemplerapport__espace-8" aria-hidden="true" />
        <AvantApres className="exemplerapport__avant-ou-apres-1" />
        <div className="exemplerapport__espace-9" aria-hidden="true" />
        <div className="exemplerapport__filet-1" />
        <div className="exemplerapport__espace-10" aria-hidden="true" />
        <p className="exemplerapport__pourquoi-c-est-un-probleme-1">{"Pourquoi c’est un problème"}</p>
        <div className="exemplerapport__espace-11" aria-hidden="true" />
        <p className="exemplerapport__la-personne-ne-voit-plus-com-1">{"La personne ne voit plus comment avancer. Elle peut croire que l’application est bloquée et abandonner."}</p>
        <div className="exemplerapport__espace-12" aria-hidden="true" />
        <p className="exemplerapport__notre-conseil-1">{"Notre conseil"}</p>
        <div className="exemplerapport__espace-13" aria-hidden="true" />
        <p className="exemplerapport__garder-continuer-visible-jus-1">{"Garder « Continuer » visible, juste au-dessus du clavier."}</p>
        <div className="exemplerapport__espace-14" aria-hidden="true" />
        <div className="exemplerapport__critere-developpeurs-1">
          <p className="exemplerapport__pour-vos-developpeurs-c-est--1">{"Pour vos développeurs : c’est corrigé quand…"}</p>
          <p className="exemplerapport__sur-un-petit-telephone-clavi-1">{"Sur un petit téléphone, clavier ouvert, on peut toucher « Continuer » sans fermer le clavier."}</p>
        </div>
      </div>
      <div className="exemplerapport__vague-de-section-3">
        <img className="exemplerapport__vector-3" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="exemplerapport__probleme-2-1">
        <p className="exemplerapport__probleme-2-important-1">{"Problème 2 · Important"}</p>
        <div className="exemplerapport__espace-15" aria-hidden="true" />
        <h2 className="exemplerapport__le-prix-arrive-trop-tard-1">{"Le prix arrive"}<br />{"trop tard."}</h2>
        <div className="exemplerapport__espace-16" aria-hidden="true" />
        <p className="exemplerapport__on-demande-le-numero-avant-d-1">{"On demande le numéro avant de montrer le total."}</p>
        <div className="exemplerapport__espace-17" aria-hidden="true" />
        <div className="exemplerapport__ecran-probleme-2-1">
          <div className="exemplerapport__haut-1">
            <div className="exemplerapport__titre-1">
              <p className="exemplerapport__votre-commande-1">{"‹  Votre commande"}</p>
              <p className="exemplerapport__etape-3-sur-3-1">{"Étape 3 sur 3"}</p>
            </div>
            <div className="exemplerapport__barre-1">
              <div className="exemplerapport__rectangle-1" />
            </div>
            <div className="exemplerapport__plat-1">
              <div className="exemplerapport__ligne-1">
                <p className="exemplerapport__thieboudienne-1-1">{"Thiéboudienne × 1"}</p>
                <p className="exemplerapport__2-500-fcfa-1">{"2 500 FCFA"}</p>
              </div>
            </div>
            <div className="exemplerapport__champ-1">
              <p className="exemplerapport__prenom-1">{"Prénom"}</p>
              <div className="exemplerapport__zone-1">
                <p className="exemplerapport__awa-1">{"Awa"}</p>
              </div>
            </div>
            <div className="exemplerapport__champ-2">
              <p className="exemplerapport__numero-de-telephone-1">{"Numéro de téléphone"}</p>
              <div className="exemplerapport__zone-2">
                <p className="exemplerapport__77-000-00-00-1">{"77 000 00 00"}</p>
              </div>
            </div>
            <div className="exemplerapport__zone-reperee-1">
              <div className="exemplerapport__ligne-2">
                <p className="exemplerapport__livraison-1">{"Livraison"}</p>
                <p className="exemplerapport__affichee-a-la-fin-1">{"affichée à la fin"}</p>
              </div>
              <div className="exemplerapport__ligne-3">
                <p className="exemplerapport__total-1">{"Total"}</p>
                <p className="exemplerapport__x-4">{"?"}</p>
              </div>
            </div>
          </div>
          <div className="exemplerapport__bas-1">
            <div className="exemplerapport__bouton-1">
              <p className="exemplerapport__continuer-1">{"Continuer"}</p>
            </div>
          </div>
        </div>
        <div className="exemplerapport__espace-18" aria-hidden="true" />
        <div className="exemplerapport__filet-2" />
        <div className="exemplerapport__espace-19" aria-hidden="true" />
        <p className="exemplerapport__pourquoi-c-est-un-probleme-2">{"Pourquoi c’est un problème"}</p>
        <div className="exemplerapport__espace-20" aria-hidden="true" />
        <p className="exemplerapport__la-personne-ne-sait-pas-comb-1">{"La personne ne sait pas combien elle va payer. Elle peut hésiter à laisser son numéro."}</p>
        <div className="exemplerapport__espace-21" aria-hidden="true" />
        <p className="exemplerapport__notre-conseil-2">{"Notre conseil"}</p>
        <div className="exemplerapport__espace-22" aria-hidden="true" />
        <p className="exemplerapport__afficher-la-livraison-et-le--1">{"Afficher la livraison et le total avant de demander le numéro."}</p>
        <div className="exemplerapport__espace-23" aria-hidden="true" />
        <div className="exemplerapport__critere-developpeurs-2">
          <p className="exemplerapport__pour-vos-developpeurs-c-est--2">{"Pour vos développeurs : c’est corrigé quand…"}</p>
          <p className="exemplerapport__le-total-livraison-comprise--1">{"Le total, livraison comprise, est visible avant le premier champ personnel."}</p>
        </div>
      </div>
      <div className="exemplerapport__vague-de-section-4">
        <img className="exemplerapport__vector-4" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="exemplerapport__section-3">
        <h2 className="exemplerapport__votre-plan-d-action-1">{"Votre plan d’action."}</h2>
        <div className="exemplerapport__espace-24" aria-hidden="true" />
        <div className="exemplerapport__liste-2">
          <div className="exemplerapport__plan-1-1">
            <h2 className="exemplerapport__1-1">{"1"}</h2>
            <div className="exemplerapport__texte-4">
              <p className="exemplerapport__a-corriger-en-premier-1">{"À corriger en premier"}</p>
              <p className="exemplerapport__garder-continuer-visible-1">{"Garder « Continuer » visible"}</p>
            </div>
          </div>
          <div className="exemplerapport__plan-2-1">
            <h2 className="exemplerapport__2-1">{"2"}</h2>
            <div className="exemplerapport__texte-5">
              <p className="exemplerapport__ensuite-1">{"Ensuite"}</p>
              <p className="exemplerapport__montrer-le-total-plus-tot-1">{"Montrer le total plus tôt"}</p>
            </div>
          </div>
        </div>
        <div className="exemplerapport__espace-25" aria-hidden="true" />
        <DetailCentre className="exemplerapport__detail-comment-nous-avons-ju-1" titre="Comment nous avons jugé" contenu={"Nous suivons la tâche étape par étape et notons ce qui gêne.\nBloquant : la personne risque de ne pas pouvoir continuer.\nImportant : elle peut continuer, mais risque d’hésiter ou d’abandonner."} />
        <div className="exemplerapport__espace-26" aria-hidden="true" />
        <p className="exemplerapport__c-est-notre-avis-pas-un-test-1">{"C’est notre avis, pas un test avec des utilisateurs."}</p>
      </div>
      <div className="exemplerapport__vague-de-section-5">
        <img className="exemplerapport__vector-5" src={svg1cbf8675} alt="" aria-hidden="true" />
      </div>
      <div className="exemplerapport__pied-de-page-1">
        <h2 className="exemplerapport__et-sur-votre-produit-1">{"Et sur votre"}<br />{"produit ?"}</h2>
        <img className="exemplerapport__trait-en-vague-2" src={svg16ab9062} alt="" aria-hidden="true" />
        <div className="exemplerapport__espace-27" aria-hidden="true" />
        <Bouton className="exemplerapport__bouton-demander-cet-audit-1" blanc onClick={demander}>Demander cet audit</Bouton>
        <div className="exemplerapport__espace-28" aria-hidden="true" />
        <span className="exemplerapport__aira-1">{"AIRA"}</span>
        <div className="exemplerapport__espace-29" aria-hidden="true" />
        <p className="exemplerapport__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
      </div>
    </main>
  )
}
