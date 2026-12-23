import '../components/Header.css'
import './BarreTunnel.css'

const VAGUE = 'M0 10 Q21.4 0 42.75 10 T85.5 10 T128.25 10 T171 10 T213.75 10 T256.5 10 T299.25 10 T342 10'

// Haut des écrans « demande » (devis et audit) : retour, avancement, menu. Pas de logo.
export default function BarreTunnel({ etape, total = 4, onRetour }) {
  return (
    <div className="barretunnel" data-site-header>
      <button type="button" className="barretunnel__retour" aria-label="Retour" onClick={onRetour}>
        <svg width="10" height="18" viewBox="0 0 10 18" aria-hidden="true"><path d="M8.5 1.5L2 9l6.5 7.5" fill="none" stroke="#1c1220" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <svg className="barretunnel__vague" viewBox="0 0 342 20" preserveAspectRatio="none" role="img" aria-label={`Étape ${etape} sur ${total}`}>
        <path d={VAGUE} pathLength="100" fill="none" stroke="#e3e3e8" strokeWidth="6" strokeLinecap="round" />
        <path d={VAGUE} pathLength="100" fill="none" stroke="#d81e5b" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(etape / total) * 100} 100`} />
      </svg>
      <button type="button" className="header__bouton-menu-1 barretunnel__menu" aria-label="Ouvrir le menu" onClick={() => window.dispatchEvent(new Event('aira:menu'))}>
        <span className="header__menu-1">Menu</span>
      </button>
    </div>
  )
}
