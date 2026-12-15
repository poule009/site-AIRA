import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import imgf502e4 from '../assets/img/f502e46464.png'
import svgc8cb1ca6 from '../assets/svg/icone-c8cb1ca6.svg'
import './EtudeWer.css'

export default function EtudeWer() {
  return (
    <main className="etudewer__racine">
      <div className="etudewer__section-1">
        <Link className="etudewer__fil-d-ariane-1" to="/travaux">
          <img className="etudewer__icone-1" src={svgc8cb1ca6} alt="" aria-hidden="true" />
          <span className="etudewer__travaux-1">{"Travaux"}</span>
          <span className="etudewer__x-1">{"/"}</span>
          <span className="etudewer__wer-1">{"Wér"}</span>
        </Link>
        <div className="etudewer__espace-1" aria-hidden="true" />
        <p className="etudewer__site-web-2026-1">{"Site web · 2026"}</p>
        <div className="etudewer__espace-2" aria-hidden="true" />
        <h2 className="etudewer__wer-2">{"Wér"}</h2>
        <div className="etudewer__espace-3" aria-hidden="true" />
        <p className="etudewer__le-site-d-un-cabinet-de-sant-1">{"Le site d’un cabinet de santé, de la présentation à la prise de rendez-vous."}</p>
        <div className="etudewer__espace-4" aria-hidden="true" />
        <div className="etudewer__fiche-1">
          <div className="etudewer__rangee-1">
            <div className="etudewer__info-client-1">
              <p className="etudewer__type-1">{"Type"}</p>
              <p className="etudewer__site-web-1">{"Site web"}</p>
            </div>
            <div className="etudewer__info-role-1">
              <p className="etudewer__role-1">{"Rôle"}</p>
              <p className="etudewer__ui-designer-1">{"UI designer"}</p>
            </div>
          </div>
          <div className="etudewer__rangee-2">
            <div className="etudewer__info-annee-1">
              <p className="etudewer__annee-1">{"Année"}</p>
              <p className="etudewer__2026-1">{"2026"}</p>
            </div>
            <div className="etudewer__info-outils-1">
              <p className="etudewer__outils-1">{"Outils"}</p>
              <p className="etudewer__figma-1">{"Figma"}</p>
            </div>
          </div>
        </div>
        <div className="etudewer__bloc-1" />
      </div>
      <div className="etudewer__section-2">
        <div className="etudewer__visuel-principal-1">
          <img className="etudewer__ecran-wer-1" src={imgf502e4} alt="Écran wer" />
        </div>
        <div className="etudewer__espace-5" aria-hidden="true" />
      </div>
      <div className="etudewer__section-3">
        <div className="etudewer__projet-similaire-1">
          <p className="etudewer__un-projet-similaire-1">{"Un projet similaire ?"}</p>
          <Link className="etudewer__demander-un-devis-1" to="/devis">
            <span className="etudewer__bouton-1">{"Demander un devis"}</span>
          </Link>
          <a className="etudewer__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="etudewer__bouton-3">{"Discuter sur WhatsApp"}</span>
          </a>
        </div>
        <div className="etudewer__navigation-projets-1">
          <Link className="etudewer__projet-precedent-1" to="/travaux/ker">
            <span className="etudewer__projet-precedent-2">{"Projet précédent"}</span>
            <span className="etudewer__ker-concept-ui-1">{"Kër · Concept UI"}</span>
          </Link>
          <Link className="etudewer__projet-suivant-1" to="/travaux/yoon">
            <span className="etudewer__projet-suivant-2">{"Projet suivant"}</span>
            <span className="etudewer__yoon-application-mobile-1">{"Yoon · Application mobile"}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
