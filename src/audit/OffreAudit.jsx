import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg16ab9062 from '../assets/svg/trait-en-vague-16ab9062.svg'
import svg1cbf8675 from '../assets/svg/vector-1cbf8675.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg50108775 from '../assets/svg/pastille-3-50108775.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import svgc74f1a49 from '../assets/svg/vague-verticale-c74f1a49.svg'
import './OffreAudit.css'
import { retourSur } from '../retour.js'

export default function OffreAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const demander = () => navigate('/audit/produit')
  const exemple = () => navigate('/audit/exemple')
  return (
    <main className="offreaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="offreaudit__section-1">
        <p className="offreaudit__audit-ux-express-1">{"Audit UX express"}</p>
        <div className="offreaudit__espace-1" aria-hidden="true" />
        <h2 className="offreaudit__vos-utilisateurs-bloquent-qu-1">{"Vos utilisateurs"}<br />{"bloquent quelque"}<br />{"part ?"}</h2>
        <img className="offreaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="offreaudit__espace-2" aria-hidden="true" />
        <p className="offreaudit__nous-examinons-une-action-de-1">{"Nous examinons une action de votre produit et vous disons quoi corriger en premier."}</p>
        <div className="offreaudit__espace-3" aria-hidden="true" />
        <Bouton className="offreaudit__bouton-demander-cet-audit-1" onClick={demander}>Demander cet audit</Bouton>
        <div className="offreaudit__espace-4" aria-hidden="true" />
        <button className="offreaudit__lien-voir-un-exemple-de-rapp-1" type="button" onClick={exemple}>
          <p className="offreaudit__voir-un-exemple-de-rapport-1">{"Voir un exemple de rapport"}</p>
        </button>
      </div>
      <div className="offreaudit__vague-de-section-1">
        <img className="offreaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="offreaudit__section-2">
        <h2 className="offreaudit__combien-ca-coute-1">{"Combien ça coûte ?"}</h2>
        <div className="offreaudit__espace-5" aria-hidden="true" />
        <p className="offreaudit__200-000-fcfa-1">{"200 000 FCFA"}</p>
        <div className="offreaudit__espace-6" aria-hidden="true" />
        <p className="offreaudit__pour-verifier-une-seule-tach-1">{"pour vérifier une seule tâche sur votre site ou votre application, comme s’inscrire, payer ou commander."}</p>
        <div className="offreaudit__espace-7" aria-hidden="true" />
        <div className="offreaudit__conditions-1">
          <p className="offreaudit__jusqu-a-8-ecrans-pages-verif-1">{"Jusqu’à 8 écrans (pages) vérifiés"}</p>
          <p className="offreaudit__sur-telephone-ou-sur-ordinat-1">{"Sur téléphone ou sur ordinateur"}</p>
          <p className="offreaudit__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés*"}</p>
          <p className="offreaudit__les-5-jours-commencent-quand-1">{"*Les 5 jours commencent quand vous avez accepté le devis, payé la première moitié et donné les accès nécessaires."}</p>
          <p className="offreaudit__confirmation-24-h-1">{"Nous confirmons sous 24 h ouvrées que votre tâche est faisable, au même prix."}</p>
        </div>
        <div className="offreaudit__espace-8" aria-hidden="true" />
        <p className="offreaudit__pour-les-agences-tech-sans-d-1">{"Pour les agences tech sans designer à temps plein."}</p>
      </div>
      <div className="offreaudit__vague-de-section-2">
        <img className="offreaudit__vector-2" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="offreaudit__section-3">
        <h2 className="offreaudit__vous-recevez-1">{"Vous recevez."}</h2>
        <div className="offreaudit__espace-9" aria-hidden="true" />
        <div className="offreaudit__liste-1">
          <div className="offreaudit__element-les-points-forts-1">
            <div className="offreaudit__ligne-1">
              <p className="offreaudit__x-1">{"✓"}</p>
              <div className="offreaudit__texte-1">
                <p className="offreaudit__les-points-forts-1">{"Les points forts"}</p>
              </div>
            </div>
            <div className="offreaudit__filet-1" />
          </div>
          <div className="offreaudit__element-les-problemes-par-pr-1">
            <div className="offreaudit__ligne-2">
              <p className="offreaudit__x-2">{"✓"}</p>
              <div className="offreaudit__texte-2">
                <p className="offreaudit__les-problemes-par-priorite-1">{"Les problèmes par priorité"}</p>
              </div>
            </div>
            <div className="offreaudit__filet-2" />
          </div>
          <div className="offreaudit__element-des-captures-annotee-1">
            <div className="offreaudit__ligne-3">
              <p className="offreaudit__x-3">{"✓"}</p>
              <div className="offreaudit__texte-3">
                <p className="offreaudit__des-captures-annotees-1">{"Des captures annotées"}</p>
                <p className="offreaudit__avec-la-gene-et-la-correctio-1">{"Avec la gêne et la correction conseillée"}</p>
              </div>
            </div>
            <div className="offreaudit__filet-3" />
          </div>
          <div className="offreaudit__element-une-proposition-apre-1">
            <div className="offreaudit__ligne-4">
              <p className="offreaudit__x-4">{"✓"}</p>
              <div className="offreaudit__texte-4">
                <p className="offreaudit__une-proposition-apres-1">{"Une proposition « après »"}</p>
                <p className="offreaudit__pour-le-probleme-principal-1">{"Pour le problème principal"}</p>
              </div>
            </div>
            <div className="offreaudit__filet-4" />
          </div>
          <div className="offreaudit__element-un-suivi-1">
            <div className="offreaudit__ligne-5">
              <p className="offreaudit__x-5">{"✓"}</p>
              <div className="offreaudit__texte-5">
                <p className="offreaudit__un-suivi-1">{"Un suivi"}</p>
                <p className="offreaudit__1-vocal-et-1-serie-de-questi-1">{"1 vocal et 1 série de questions sous 7 jours"}</p>
              </div>
            </div>
            <div className="offreaudit__filet-5" />
          </div>
        </div>
        <div className="offreaudit__espace-10" aria-hidden="true" />
        <DetailCentre className="offreaudit__detail-ce-qui-n-est-pas-comp-1" titre="Ce qui n’est pas compris" contenu="C’est notre avis, pas un test avec des utilisateurs. La refonte des autres écrans et le développement ne sont pas inclus." />
      </div>
      <div className="offreaudit__section-4">
        <h2 className="offreaudit__de-votre-demande-au-rapport-1">{"De votre demande"}<br />{"au rapport."}</h2>
        <div className="offreaudit__espace-11" aria-hidden="true" />
        <div className="offreaudit__etapes-en-vague-1">
          <img className="offreaudit__vague-verticale-1" src={svgc74f1a49} alt="" aria-hidden="true" />
          <p className="offreaudit__vous-envoyez-votre-produit-1">{"Vous envoyez votre produit"}</p>
          <p className="offreaudit__vous-acceptez-le-devis-1">{"Vous acceptez le devis"}</p>
          <p className="offreaudit__vous-recevez-le-rapport-1">{"Vous recevez le rapport"}</p>
          <img className="offreaudit__pastille-1-1" src={svg50108775} alt="" aria-hidden="true" />
          <p className="offreaudit__numero-1-1">{"1"}</p>
          <img className="offreaudit__pastille-2-1" src={svg50108775} alt="" aria-hidden="true" />
          <p className="offreaudit__numero-2-1">{"2"}</p>
          <img className="offreaudit__pastille-3-1" src={svg50108775} alt="" aria-hidden="true" />
          <p className="offreaudit__numero-3-1">{"3"}</p>
        </div>
      </div>
      <div className="offreaudit__vague-de-section-3">
        <img className="offreaudit__vector-3" src={svg1cbf8675} alt="" aria-hidden="true" />
      </div>
      <div className="offreaudit__pied-de-page-1">
        <h2 className="offreaudit__parlons-de-votre-produit-1">{"Parlons de votre"}<br />{"produit."}</h2>
        <img className="offreaudit__trait-en-vague-2" src={svg16ab9062} alt="" aria-hidden="true" />
        <div className="offreaudit__espace-12" aria-hidden="true" />
        <Bouton className="offreaudit__bouton-demander-cet-audit-2" blanc onClick={demander}>Demander cet audit</Bouton>
        <div className="offreaudit__espace-13" aria-hidden="true" />
        <span className="offreaudit__aira-1">{"AIRA"}</span>
        <div className="offreaudit__espace-14" aria-hidden="true" />
        <p className="offreaudit__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
      </div>
      <div className="offreaudit__barre-fixe-1">
        <p className="offreaudit__rappel-de-prix-1">{"200 000 FCFA · rapport en 5 jours ouvrés"}</p>
        <div className="offreaudit__bouton-continuer-1">
          <p className="offreaudit__bouton-1">{"Demander cet audit"}</p>
        </div>
      </div>
    </main>
  )
}
