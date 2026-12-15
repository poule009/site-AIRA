import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import imge1ec4a from '../assets/img/e1ec4af1f9.png'
import svgc8cb1ca6 from '../assets/svg/icone-c8cb1ca6.svg'
import './EtudeNatt.css'

export default function EtudeNatt() {
  return (
    <main className="etudenatt__racine">
      <div className="etudenatt__section-1">
        <Link className="etudenatt__fil-d-ariane-1" to="/travaux">
          <img className="etudenatt__icone-1" src={svgc8cb1ca6} alt="" aria-hidden="true" />
          <span className="etudenatt__travaux-1">{"Travaux"}</span>
          <span className="etudenatt__x-1">{"/"}</span>
          <span className="etudenatt__natt-1">{"Natt"}</span>
        </Link>
        <div className="etudenatt__espace-1" aria-hidden="true" />
        <p className="etudenatt__application-mobile-2026-1">{"Application mobile · 2026"}</p>
        <div className="etudenatt__espace-2" aria-hidden="true" />
        <h2 className="etudenatt__natt-2">{"Natt"}</h2>
        <div className="etudenatt__espace-3" aria-hidden="true" />
        <p className="etudenatt__une-application-de-tontine-d-1">{"Une application de tontine, de la création du groupe au suivi des cotisations."}</p>
        <div className="etudenatt__espace-4" aria-hidden="true" />
        <div className="etudenatt__fiche-1">
          <div className="etudenatt__rangee-1">
            <div className="etudenatt__info-client-1">
              <p className="etudenatt__type-1">{"Type"}</p>
              <p className="etudenatt__application-mobile-1">{"Application mobile"}</p>
            </div>
            <div className="etudenatt__info-role-1">
              <p className="etudenatt__role-1">{"Rôle"}</p>
              <p className="etudenatt__ui-designer-1">{"UI designer"}</p>
            </div>
          </div>
          <div className="etudenatt__rangee-2">
            <div className="etudenatt__info-annee-1">
              <p className="etudenatt__annee-1">{"Année"}</p>
              <p className="etudenatt__2026-1">{"2026"}</p>
            </div>
            <div className="etudenatt__info-outils-1">
              <p className="etudenatt__outils-1">{"Outils"}</p>
              <p className="etudenatt__figma-1">{"Figma"}</p>
            </div>
          </div>
        </div>
        <div className="etudenatt__bloc-1" />
      </div>
      <div className="etudenatt__section-2">
        <div className="etudenatt__visuel-principal-1">
          <img className="etudenatt__ecran-natt1-1" src={imge1ec4a} alt="Écran natt1" />
        </div>
        <div className="etudenatt__espace-5" aria-hidden="true" />
      </div>
      <div className="etudenatt__section-3">
        <div className="etudenatt__projet-similaire-1">
          <p className="etudenatt__un-projet-similaire-1">{"Un projet similaire ?"}</p>
          <Link className="etudenatt__demander-un-devis-1" to="/devis">
            <span className="etudenatt__bouton-1">{"Demander un devis"}</span>
          </Link>
          <a className="etudenatt__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="etudenatt__bouton-3">{"Discuter sur WhatsApp"}</span>
          </a>
        </div>
        <div className="etudenatt__navigation-projets-1">
          <Link className="etudenatt__projet-precedent-1" to="/travaux/ndawal">
            <span className="etudenatt__projet-precedent-2">{"Projet précédent"}</span>
            <span className="etudenatt__ndawal-site-web-1">{"Ndawal · Site web"}</span>
          </Link>
          <Link className="etudenatt__projet-suivant-1" to="/travaux/jang-ia">
            <span className="etudenatt__projet-suivant-2">{"Projet suivant"}</span>
            <span className="etudenatt__jang-ia-application-mobile-1">{"Jàng IA · Application mobile"}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
