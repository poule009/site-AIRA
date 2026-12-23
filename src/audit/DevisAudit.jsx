import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './DevisAudit.css'
import { retourSur } from '../retour.js'

export default function DevisAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="devisaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="devisaudit__section-1">
        <p className="devisaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="devisaudit__espace-1" aria-hidden="true" />
        <h2 className="devisaudit__votre-devis-1">{"Votre"}<br />{"devis."}</h2>
        <img className="devisaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="devisaudit__espace-2" aria-hidden="true" />
        <div className="devisaudit__espace-3" aria-hidden="true" />
        <p className="devisaudit__200-000-fcfa-1">{"200 000 FCFA"}</p>
        <div className="devisaudit__espace-4" aria-hidden="true" />
        <p className="devisaudit__audit-ux-express-1">{"Audit UX express"}</p>
        <div className="devisaudit__espace-5" aria-hidden="true" />
        <div className="devisaudit__liste-1">
          <div className="devisaudit__fiche-tache-verifiee-1">
            <div className="devisaudit__ligne-1">
              <p className="devisaudit__tache-verifiee-1">{"Tâche vérifiée"}</p>
              <p className="devisaudit__commander-1">{"Commander"}</p>
            </div>
            <div className="devisaudit__rectangle-1" />
          </div>
          <div className="devisaudit__fiche-appareil-1">
            <div className="devisaudit__ligne-2">
              <p className="devisaudit__appareil-1">{"Appareil"}</p>
              <p className="devisaudit__telephone-1">{"Téléphone"}</p>
            </div>
            <div className="devisaudit__rectangle-2" />
          </div>
          <div className="devisaudit__fiche-ecrans-1">
            <div className="devisaudit__ligne-3">
              <p className="devisaudit__ecrans-1">{"Écrans"}</p>
              <p className="devisaudit__8-maximum-1">{"8 maximum"}</p>
            </div>
            <div className="devisaudit__rectangle-3" />
          </div>
          <div className="devisaudit__fiche-delai-1">
            <div className="devisaudit__ligne-4">
              <p className="devisaudit__delai-1">{"Délai"}</p>
              <p className="devisaudit__5-jours-ouvres-1">{"5 jours ouvrés*"}</p>
            </div>
            <div className="devisaudit__rectangle-4" />
          </div>
          <div className="devisaudit__fiche-devis-valable-1">
            <div className="devisaudit__ligne-5">
              <p className="devisaudit__devis-valable-1">{"Devis valable"}</p>
              <p className="devisaudit__30-jours-1">{"30 jours"}</p>
            </div>
            <div className="devisaudit__rectangle-5" />
          </div>
        </div>
        <div className="devisaudit__espace-6" aria-hidden="true" />
        <p className="devisaudit__exemple-la-tache-et-l-appare-1">{"*Les 5 jours commencent quand vous avez accepté le devis, payé la première moitié et donné les accès nécessaires."}</p>
      </div>
      <div className="devisaudit__vague-de-section-1">
        <img className="devisaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="devisaudit__section-2">
        <h2 className="devisaudit__vous-payez-en-2-fois-1">{"Vous payez en 2 fois."}</h2>
        <div className="devisaudit__espace-7" aria-hidden="true" />
        <div className="devisaudit__versements-1">
          <div className="devisaudit__versement-1-1">
            <div className="devisaudit__pastille-1">
              <p className="devisaudit__1-1">{"1"}</p>
            </div>
            <div className="devisaudit__texte-1">
              <div className="devisaudit__montant-1">
                <p className="devisaudit__a-l-accord-1">{"À l’accord"}</p>
                <p className="devisaudit__100-000-fcfa-1">{"100 000 FCFA"}</p>
              </div>
              <p className="devisaudit__pour-demarrer-1">{"Pour démarrer"}</p>
            </div>
          </div>
          <div className="devisaudit__versement-2-1">
            <div className="devisaudit__pastille-2">
              <p className="devisaudit__2-1">{"2"}</p>
            </div>
            <div className="devisaudit__texte-2">
              <div className="devisaudit__montant-2">
                <p className="devisaudit__rapport-pret-1">{"Rapport prêt"}</p>
                <p className="devisaudit__100-000-fcfa-2">{"100 000 FCFA"}</p>
              </div>
              <p className="devisaudit__avant-de-l-ouvrir-en-entier-1">{"Avant de l’ouvrir en entier"}</p>
            </div>
          </div>
        </div>
        <div className="devisaudit__espace-8" aria-hidden="true" />
        <p className="devisaudit__par-wave-orange-money-ou-vir-1">{"Par Wave, Orange Money ou virement."}</p>
      </div>
      <div className="devisaudit__vague-de-section-2">
        <img className="devisaudit__vector-2" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="devisaudit__section-3">
        <h2 className="devisaudit__vous-recevez-1">{"Vous recevez."}</h2>
        <div className="devisaudit__espace-9" aria-hidden="true" />
        <div className="devisaudit__liste-2">
          <div className="devisaudit__element-les-points-forts-1">
            <div className="devisaudit__ligne-6">
              <p className="devisaudit__x-1">{"✓"}</p>
              <div className="devisaudit__texte-3">
                <p className="devisaudit__les-points-forts-1">{"Les points forts"}</p>
              </div>
            </div>
            <div className="devisaudit__filet-1" />
          </div>
          <div className="devisaudit__element-les-problemes-par-pr-1">
            <div className="devisaudit__ligne-7">
              <p className="devisaudit__x-2">{"✓"}</p>
              <div className="devisaudit__texte-4">
                <p className="devisaudit__les-problemes-par-priorite-1">{"Les problèmes par priorité"}</p>
              </div>
            </div>
            <div className="devisaudit__filet-2" />
          </div>
          <div className="devisaudit__element-des-captures-annotee-1">
            <div className="devisaudit__ligne-8">
              <p className="devisaudit__x-3">{"✓"}</p>
              <div className="devisaudit__texte-5">
                <p className="devisaudit__des-captures-annotees-1">{"Des captures annotées"}</p>
                <p className="devisaudit__avec-la-gene-et-la-correctio-1">{"Avec la gêne et la correction conseillée"}</p>
              </div>
            </div>
            <div className="devisaudit__filet-3" />
          </div>
          <div className="devisaudit__element-une-proposition-apre-1">
            <div className="devisaudit__ligne-9">
              <p className="devisaudit__x-4">{"✓"}</p>
              <div className="devisaudit__texte-6">
                <p className="devisaudit__une-proposition-apres-1">{"Une proposition « après »"}</p>
                <p className="devisaudit__pour-le-probleme-principal-1">{"Pour le problème principal"}</p>
              </div>
            </div>
            <div className="devisaudit__filet-4" />
          </div>
          <div className="devisaudit__element-un-suivi-1">
            <div className="devisaudit__ligne-10">
              <p className="devisaudit__x-5">{"✓"}</p>
              <div className="devisaudit__texte-7">
                <p className="devisaudit__un-suivi-1">{"Un suivi"}</p>
                <p className="devisaudit__1-vocal-et-1-serie-de-questi-1">{"1 vocal et 1 série de questions sous 7 jours"}</p>
              </div>
            </div>
            <div className="devisaudit__filet-5" />
          </div>
        </div>
        <div className="devisaudit__espace-10" aria-hidden="true" />
        <DetailCentre className="devisaudit__detail-ce-qui-n-est-pas-comp-1" titre="Ce qui n’est pas compris" contenu={"Tests utilisateurs, refonte des autres écrans et développement."} />
        <DetailCentre className="devisaudit__detail-annulation-1" titre="Annulation" contenu={"Avant le premier paiement : gratuite. Après, si le travail n’a pas commencé : remboursé. Travail commencé : le premier paiement est gardé, rien de plus à payer."} />
      </div>
      <div className="devisaudit__vague-de-section-3">
        <img className="devisaudit__vector-3" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="devisaudit__section-4">
        <h2 className="devisaudit__votre-reponse-1">{"Votre réponse."}</h2>
        <div className="devisaudit__espace-11" aria-hidden="true" />
        <p className="devisaudit__rien-ne-commence-sans-votre--1">{"Rien ne commence sans votre accord."}</p>
        <div className="devisaudit__espace-12" aria-hidden="true" />
        <Bouton className="devisaudit__bouton-accepter-le-devis-1" onClick={() => navigate('/audit/acompte')}>{"Accepter le devis"}</Bouton>
        <div className="devisaudit__espace-13" aria-hidden="true" />
        <Bouton className="devisaudit__bouton-demander-une-modifica-1" contour onClick={() => navigate('/audit/devis/modifier')}>{"Demander une modification"}</Bouton>
        <div className="devisaudit__espace-14" aria-hidden="true" />
        <button className="devisaudit__lien-refuser-le-devis-1" type="button" onClick={() => navigate("/audit/devis/refuse")}>
          <p className="devisaudit__refuser-le-devis-1">{"Refuser le devis"}</p>
        </button>
      </div>
      <div className="devisaudit__barre-fixe-1">
        <p className="devisaudit__rappel-de-prix-1">{"200 000 FCFA · rapport en 5 jours ouvrés"}</p>
        <Bouton className="devisaudit__bouton-continuer-1" onClick={() => navigate('/audit/acompte')}>{"Accepter le devis"}</Bouton>
      </div>
    </main>
  )
}
