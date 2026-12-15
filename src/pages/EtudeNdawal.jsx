import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import imgae17e7 from '../assets/img/ae17e7d9a3.png'
import svgc8cb1ca6 from '../assets/svg/icone-c8cb1ca6.svg'
import './EtudeNdawal.css'

export default function EtudeNdawal() {
  return (
    <main className="etudendawal__racine">
      <div className="etudendawal__section-1">
        <Link className="etudendawal__fil-d-ariane-1" to="/travaux">
          <img className="etudendawal__icone-1" src={svgc8cb1ca6} alt="" aria-hidden="true" />
          <span className="etudendawal__travaux-1">{"Travaux"}</span>
          <span className="etudendawal__x-1">{"/"}</span>
          <span className="etudendawal__ndawal-1">{"Ndawal"}</span>
        </Link>
        <div className="etudendawal__espace-1" aria-hidden="true" />
        <p className="etudendawal__site-web-2026-1">{"Site web · 2026"}</p>
        <div className="etudendawal__espace-2" aria-hidden="true" />
        <h2 className="etudendawal__ndawal-2">{"Ndawal"}</h2>
        <div className="etudendawal__espace-3" aria-hidden="true" />
        <p className="etudendawal__le-site-d-un-restaurant-de-l-1">{"Le site d’un restaurant, de la découverte du menu à la réservation."}</p>
        <div className="etudendawal__espace-4" aria-hidden="true" />
        <div className="etudendawal__fiche-1">
          <div className="etudendawal__rangee-1">
            <div className="etudendawal__info-client-1">
              <p className="etudendawal__type-1">{"Type"}</p>
              <p className="etudendawal__site-web-1">{"Site web"}</p>
            </div>
            <div className="etudendawal__info-role-1">
              <p className="etudendawal__role-1">{"Rôle"}</p>
              <p className="etudendawal__ui-designer-1">{"UI designer"}</p>
            </div>
          </div>
          <div className="etudendawal__rangee-2">
            <div className="etudendawal__info-annee-1">
              <p className="etudendawal__annee-1">{"Année"}</p>
              <p className="etudendawal__2026-1">{"2026"}</p>
            </div>
            <div className="etudendawal__info-outils-1">
              <p className="etudendawal__outils-1">{"Outils"}</p>
              <p className="etudendawal__figma-1">{"Figma"}</p>
            </div>
          </div>
        </div>
        <div className="etudendawal__bloc-1" />
      </div>
      <div className="etudendawal__section-2">
        <div className="etudendawal__visuel-principal-1">
          <img className="etudendawal__ecran-ndawal-1" src={imgae17e7} alt="Écran ndawal" />
        </div>
        <div className="etudendawal__espace-5" aria-hidden="true" />
      </div>
      <div className="etudendawal__section-3">
        <div className="etudendawal__projet-similaire-1">
          <p className="etudendawal__un-projet-similaire-1">{"Un projet similaire ?"}</p>
          <Link className="etudendawal__demander-un-devis-1" to="/devis">
            <span className="etudendawal__bouton-1">{"Demander un devis"}</span>
          </Link>
          <a className="etudendawal__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="etudendawal__bouton-3">{"Discuter sur WhatsApp"}</span>
          </a>
        </div>
        <div className="etudendawal__navigation-projets-1">
          <Link className="etudendawal__projet-precedent-1" to="/travaux/yoon">
            <span className="etudendawal__projet-precedent-2">{"Projet précédent"}</span>
            <span className="etudendawal__yoon-application-mobile-1">{"Yoon · Application mobile"}</span>
          </Link>
          <Link className="etudendawal__projet-suivant-1" to="/travaux/natt">
            <span className="etudendawal__projet-suivant-2">{"Projet suivant"}</span>
            <span className="etudendawal__natt-application-mobile-1">{"Natt · Application mobile"}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
