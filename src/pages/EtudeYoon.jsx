import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import img32a078 from '../assets/img/32a078127b.png'
import svgc8cb1ca6 from '../assets/svg/icone-c8cb1ca6.svg'
import './EtudeYoon.css'

export default function EtudeYoon() {
  return (
    <main className="etudeyoon__racine">
      <div className="etudeyoon__section-1">
        <Link className="etudeyoon__fil-d-ariane-1" to="/travaux">
          <img className="etudeyoon__icone-1" src={svgc8cb1ca6} alt="" aria-hidden="true" />
          <span className="etudeyoon__travaux-1">{"Travaux"}</span>
          <span className="etudeyoon__x-1">{"/"}</span>
          <span className="etudeyoon__yoon-1">{"Yoon"}</span>
        </Link>
        <div className="etudeyoon__espace-1" aria-hidden="true" />
        <p className="etudeyoon__application-mobile-2026-1">{"Application mobile · 2026"}</p>
        <div className="etudeyoon__espace-2" aria-hidden="true" />
        <h2 className="etudeyoon__yoon-2">{"Yoon"}</h2>
        <div className="etudeyoon__espace-3" aria-hidden="true" />
        <p className="etudeyoon__une-application-de-suivi-de--1">{"Une application de suivi de livraison, de la commande à la réception."}</p>
        <div className="etudeyoon__espace-4" aria-hidden="true" />
        <div className="etudeyoon__fiche-1">
          <div className="etudeyoon__rangee-1">
            <div className="etudeyoon__info-client-1">
              <p className="etudeyoon__type-1">{"Type"}</p>
              <p className="etudeyoon__application-mobile-1">{"Application mobile"}</p>
            </div>
            <div className="etudeyoon__info-role-1">
              <p className="etudeyoon__role-1">{"Rôle"}</p>
              <p className="etudeyoon__ui-designer-1">{"UI designer"}</p>
            </div>
          </div>
          <div className="etudeyoon__rangee-2">
            <div className="etudeyoon__info-annee-1">
              <p className="etudeyoon__annee-1">{"Année"}</p>
              <p className="etudeyoon__2026-1">{"2026"}</p>
            </div>
            <div className="etudeyoon__info-outils-1">
              <p className="etudeyoon__outils-1">{"Outils"}</p>
              <p className="etudeyoon__figma-1">{"Figma"}</p>
            </div>
          </div>
        </div>
        <div className="etudeyoon__bloc-1" />
      </div>
      <div className="etudeyoon__section-2">
        <div className="etudeyoon__visuel-principal-1">
          <img className="etudeyoon__ecran-yoon1-1" src={img32a078} alt="Écran yoon1" />
        </div>
        <div className="etudeyoon__espace-5" aria-hidden="true" />
      </div>
      <div className="etudeyoon__section-3">
        <div className="etudeyoon__projet-similaire-1">
          <p className="etudeyoon__un-projet-similaire-1">{"Un projet similaire ?"}</p>
          <Link className="etudeyoon__demander-un-devis-1" to="/devis">
            <span className="etudeyoon__bouton-1">{"Demander un devis"}</span>
          </Link>
          <a className="etudeyoon__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="etudeyoon__bouton-3">{"Discuter sur WhatsApp"}</span>
          </a>
        </div>
        <div className="etudeyoon__navigation-projets-1">
          <Link className="etudeyoon__projet-precedent-1" to="/travaux/wer">
            <span className="etudeyoon__projet-precedent-2">{"Projet précédent"}</span>
            <span className="etudeyoon__wer-site-web-1">{"Wér · Site web"}</span>
          </Link>
          <Link className="etudeyoon__projet-suivant-1" to="/travaux/ndawal">
            <span className="etudeyoon__projet-suivant-2">{"Projet suivant"}</span>
            <span className="etudeyoon__ndawal-site-web-1">{"Ndawal · Site web"}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
