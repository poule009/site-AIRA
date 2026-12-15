import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import svg1cbf8675 from '../assets/svg/vector-1cbf8675.svg'
import svg7ad151bd from '../assets/svg/vector-7ad151bd.svg'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer__pied-de-page-1">
      <div className="footer__bord-en-vague-1">
        <img className="footer__vector-1" src={svg1cbf8675} alt="" aria-hidden="true" />
      </div>
      <div className="footer__bloc-1">
        <h2 className="footer__parlons-de-votre-projet-1">{"Parlons de votre"}<br />{"projet."}</h2>
        <div className="footer__icone-1">
          <img className="footer__vector-2" src={svg7ad151bd} alt="" aria-hidden="true" />
        </div>
        <div className="footer__bloc-2" />
        <Link className="footer__demarrer-mon-projet-1" to="/devis">
          <span className="footer__bouton-1">{"Démarrer mon projet"}</span>
        </Link>
        <a className="footer__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
          <span className="footer__bouton-3">{"Écrire sur WhatsApp"}</span>
        </a>
        <div className="footer__bloc-3" />
        <div className="footer__bloc-4" />
        <div className="footer__bloc-5" />
        <span className="footer__aira-1">{"AIRA"}</span>
        <p className="footer__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
        <div className="footer__rangee-1">
          <Link className="footer__lien-offres-1" to="/offres">
            <span className="footer__offres-1">{"Offres"}</span>
          </Link>
          <Link className="footer__lien-travaux-1" to="/travaux">
            <span className="footer__travaux-1">{"Travaux"}</span>
          </Link>
          <Link className="footer__lien-a-propos-1" to="/a-propos">
            <span className="footer__a-propos-1">{"À propos"}</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
