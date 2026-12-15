import { Link } from 'react-router-dom'
import svgb5841ae9 from '../assets/svg/icone-b5841ae9.svg'
import './HeaderAudit.css'

export default function HeaderAudit({ onRetour, onMenu }) {
  return (
    onRetour ? (
      <header className="headeraudit__enteteoui-1" data-site-header>
        <button className="headeraudit__fleche-retour-1" type="button" aria-label="Retour" onClick={onRetour}>
          <img className="headeraudit__icone-1" src={svgb5841ae9} alt="" aria-hidden="true" />
        </button>
        <Link className="headeraudit__logo-1" to="/">
          <span className="headeraudit__aira-1">{"AIRA"}</span>
        </Link>
        <button className="headeraudit__bouton-menu-1" type="button" aria-label="Ouvrir le menu" onClick={onMenu}>
          <p className="headeraudit__menu-1">{"Menu"}</p>
        </button>
      </header>
    ) : (
      <header className="headeraudit__entetenon-1" data-site-header>
        <Link className="headeraudit__logo-2" to="/">
          <span className="headeraudit__aira-2">{"AIRA"}</span>
        </Link>
        <button className="headeraudit__bouton-menu-2" type="button" aria-label="Ouvrir le menu" onClick={onMenu}>
          <p className="headeraudit__menu-2">{"Menu"}</p>
        </button>
      </header>
    )
  )
}
