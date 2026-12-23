import { Link, useNavigate } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import imgEcran from '../assets/img/4ddebf7fe3.webp'
import svgCoche from '../assets/svg/icone-db7d3fbf.svg'
import '../pages/Offres.css'
import '../components/Footer.css'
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
        <div className="offres__illustration-audit-1">
          <img className="offres__ecran-ker-panier-1" src={imgEcran} alt="Exemple d’écran annoté" />
          <div className="offres__repere-1-1"><p className="offres__1-1">{"1"}</p></div>
          <div className="offres__repere-2-1"><p className="offres__2-1">{"2"}</p></div>
          <div className="offres__note-1-1"><p className="offres__point-1-1">{"Point 1"}</p><p className="offres__a-corriger-d-abord-1">{"À corriger d’abord"}</p></div>
          <div className="offres__note-2-1"><p className="offres__point-2-1">{"Point 2"}</p><p className="offres__a-corriger-ensuite-1">{"À corriger ensuite"}</p></div>
        </div>
        <button className="offreaudit__lien-voir-un-exemple-de-rapp-1" type="button" onClick={exemple}>
          <p className="offreaudit__voir-un-exemple-de-rapport-1">{"Voir un exemple de rapport"}</p>
        </button>
      </div>
      <div className="offreaudit__vague-de-section-1">
        <img className="offreaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="offreaudit__section-2">
        <h2 className="offreaudit__combien-ca-coute-1">{"Combien ça coûte ?"}</h2>
        <p className="offreaudit__prix">{"200 000"}<span>{" FCFA"}</span></p>
        <p className="offreaudit__prix-phrase">{"Une tâche de votre produit, vérifiée."}</p>
        <div className="offreaudit__chiffres">
          <p><strong>{"8"}</strong>{"écrans maximum"}</p>
          <p><strong>{"5"}</strong>{"jours ouvrés*"}</p>
          <p><strong>{"2"}</strong>{"paiements égaux"}</p>
        </div>
        <DetailCentre className="offreaudit__conditions" titre="Les conditions" contenu="Une tâche, comme s’inscrire, payer ou commander, sur téléphone ou sur ordinateur. Les deux appareils comptent pour 2 audits : 400 000 FCFA, 8 jours ouvrés. *Les 5 jours commencent après votre accord, le premier paiement de 100 000 FCFA et les accès. Faisabilité confirmée sous 24 h ouvrées. Pensé pour les agences tech sans designer à temps plein." />
      </div>
      <div className="offreaudit__vague-de-section-2">
        <img className="offreaudit__vector-2" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="offreaudit__section-3">
        <h2 className="offreaudit__vous-recevez-1">{"Vous recevez."}</h2>
        <div className="offreaudit__espace-9" aria-hidden="true" />
        <div className="offres__inclus">
          <div className="offres__inclus-liste">
            {[["Les points forts"], ["Les problèmes par priorité"], ["Des captures annotées", "Avec la gêne et la correction conseillée"], ["Une proposition « après »", "Pour le problème principal"], ["Un suivi", "1 vocal et 1 série de questions sous 7 jours"]].map(([t, d]) => (
              <p className="offres__inclus-ligne" key={t}><img src={svgCoche} alt="" aria-hidden="true" width="14" height="14" /><span>{t}{d && <small className="offreaudit__precision">{d}</small>}</span></p>
            ))}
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
        <a className="footer__bouton-2 offreaudit__whatsapp" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur l’audit UX.")} target="_blank" rel="noopener noreferrer">
          <span className="footer__bouton-3">{"Écrire sur WhatsApp"}</span>
        </a>
        <span className="offreaudit__aira-1">{"AIRA"}</span>
        <p className="offreaudit__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
        <div className="offreaudit__liens">
          <Link to="/offres">{"Offres"}</Link><Link to="/travaux">{"Travaux"}</Link><Link to="/a-propos">{"À propos"}</Link>
        </div>
      </div>
      <div className="offreaudit__barre-fixe-1">
        <p className="offreaudit__rappel-de-prix-1">{"200 000 FCFA · rapport en 5 jours ouvrés"}</p>
        <button className="offreaudit__bouton-continuer-1" type="button" onClick={demander}>
          <span className="offreaudit__bouton-1">{"Demander cet audit"}</span>
        </button>
      </div>
    </main>
  )
}
