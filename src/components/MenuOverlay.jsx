import Icone from './Icone.jsx'
import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import { useTheme } from '../theme/useTheme.js'
import { Lune, Soleil } from '../theme/Icones.jsx'
import './MenuOverlay.css'

const LIENS = [['/offres', 'Offres'], ['/travaux', 'Travaux'], ['/a-propos', 'À propos'], ['/connexion', 'Mon espace']]

export default function MenuOverlay({ onClose, demandes }) {
  const { sombre, basculer } = useTheme()
  return (
    <div className="menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="menu__colonne">
        <div className="menu__haut">
          <Link className="menu__marque" to="/" onClick={onClose}><Icone taille={72} /></Link>
          <button className="menu__fermer" type="button" onClick={onClose} aria-label="Fermer le menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <div className="menu__centre">
          <nav className="menu__liens">
            {LIENS.map(([vers, nom]) => <Link key={vers} className="menu__lien" to={vers} onClick={onClose}>{nom}</Link>)}
            {demandes && <button className="menu__lien" type="button" onClick={demandes}>Mes demandes</button>}
          </nav>
          <div className="menu__outils">
            <a className="menu__outil" href={urlWhatsApp('Bonjour, je voudrais en savoir plus sur AIRA.')} target="_blank" rel="noopener noreferrer">
              <span className="menu__pastille">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" /></svg>
              </span>
              Écrire sur WhatsApp
            </a>
            <button className="menu__outil" type="button" onClick={basculer} aria-pressed={sombre}>
              <span className="menu__pastille">{sombre ? <Soleil /> : <Lune />}</span>
              {sombre ? 'Mode clair' : 'Mode sombre'}
            </button>
          </div>
        </div>
        <div className="menu__bas">
          <Link className="menu__devis" to="/devis" onClick={onClose}>Démarrer mon projet</Link>
        </div>
      </div>
    </div>
  )
}
