import { Link } from 'react-router-dom'
import './Header.css'

export default function Header({ onMenu }) {
  return (
    <header className="header__en-tete-site-1" data-site-header>
      <Link className="header__logo-1" to="/">
        <span className="header__aira-1">{"AIRA"}</span>
      </Link>
      <button className="header__bouton-menu-1" type="button" onClick={onMenu} aria-label="Ouvrir le menu">
        <span className="header__menu-1">{"Menu"}</span>
      </button>
    </header>
  )
}
