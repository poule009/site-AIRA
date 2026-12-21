import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import svgb242dc05 from '../assets/svg/fleche-b242dc05.svg'
import svgd22b11ae from '../assets/svg/logo-aira-d22b11ae.svg'
import svgfb847e88 from '../assets/svg/fermer-fb847e88.svg'
import { useTheme } from '../theme/useTheme.js'
import { Lune, Soleil } from '../theme/Icones.jsx'
import '../theme/theme.css'
import './MenuOverlay.css'

export default function MenuOverlay({ onClose, demandes }) {
  const { sombre, basculer } = useTheme()
  return (
    <div className="menuoverlay__racine" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="menuoverlay__racine__inner">
      <div className="menuoverlay__haut-du-menu-1">
        <Link className="menuoverlay__marque-1" to="/" onClick={onClose}>
          <img className="menuoverlay__logo-aira-1" src={svgd22b11ae} alt="" aria-hidden="true" />
          <span className="menuoverlay__aira-1">{"AIRA"}</span>
        </Link>
        <button className="menuoverlay__fermer-1" type="button" onClick={onClose} aria-label="Fermer le menu"><img src={svgfb847e88} alt="" aria-hidden="true" /></button>
      </div>
      <div className="menuoverlay__section-1">
        <div className="menuoverlay__liens-1">
          <Link className="menuoverlay__lien-offres-1" to="/offres" onClick={onClose}>
            <span className="menuoverlay__offres-1">{"Offres"}</span>
            <span className="menuoverlay__des-150-000-fcfa-1">{"Dès 150 000 FCFA"}</span>
          </Link>
          <Link className="menuoverlay__lien-travaux-1" to="/travaux" onClick={onClose}>
            <span className="menuoverlay__travaux-1">{"Travaux"}</span>
            <span className="menuoverlay__6-projets-1">{"6 projets"}</span>
          </Link>
          <Link className="menuoverlay__lien-a-propos-1" to="/a-propos" onClick={onClose}>
            <span className="menuoverlay__a-propos-1">{"À propos"}</span>
          </Link>
          {demandes && (
            <button className="menuoverlay__lien-a-propos-1" type="button" onClick={demandes}>
              <span className="menuoverlay__a-propos-1">{"Mes demandes"}</span>
            </button>
          )}
        </div>
        <div className="menuoverlay__actions-1">
          <Link className="menuoverlay__mon-espace-1" to="/connexion" onClick={onClose}>
            <div className="menuoverlay__frame-1">
              <p className="menuoverlay__mon-espace-2">{"Mon espace"}</p>
              <p className="menuoverlay__suivre-mon-projet-1">{"Suivre mon projet"}</p>
            </div>
            <img className="menuoverlay__fleche-1" src={svgb242dc05} alt="" aria-hidden="true" />
          </Link>
          <Link className="menuoverlay__demander-un-devis-1" to="/devis" onClick={onClose}>
            <span className="menuoverlay__bouton-1">{"Démarrer mon projet"}</span>
          </Link>
          <a className="menuoverlay__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="menuoverlay__bouton-3">{"Écrire sur WhatsApp"}</span>
          </a>
          <button className="menuoverlay__bouton-2 btheme-menu" type="button" onClick={basculer} aria-pressed={sombre}>
            <span className="menuoverlay__bouton-3" style={{ display: 'inline-flex' }}>{sombre ? <Soleil /> : <Lune />}</span>
            <span className="menuoverlay__bouton-3">{sombre ? 'Mode clair' : 'Mode sombre'}</span>
          </button>
        </div>
      </div>
      </div>
    </div>
  )
}
