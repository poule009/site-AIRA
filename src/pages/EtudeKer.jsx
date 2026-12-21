import { Link } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import img7e0f02 from '../assets/img/7e0f02ab02.webp'
import svg94c57f0d from '../assets/svg/suivant-94c57f0d.svg'
import svga0e567a8 from '../assets/svg/precedent-a0e567a8.svg'
import svgc8cb1ca6 from '../assets/svg/icone-c8cb1ca6.svg'
import svge957ceab from '../assets/svg/icone-e957ceab.svg'
import './EtudeKer.css'

export default function EtudeKer() {
  return (
    <main className="etudeker__racine">
      <div className="etudeker__section-1">
        <Link className="etudeker__fil-d-ariane-1" to="/travaux">
          <img className="etudeker__icone-1" src={svgc8cb1ca6} alt="" aria-hidden="true" />
          <span className="etudeker__travaux-1">{"Travaux"}</span>
          <span className="etudeker__x-1">{"/"}</span>
          <span className="etudeker__concept-ui-1">{"Concept UI"}</span>
        </Link>
        <div className="etudeker__espace-1" aria-hidden="true" />
        <p className="etudeker__concept-ui-2026-1">{"Concept UI · 2026"}</p>
        <div className="etudeker__espace-2" aria-hidden="true" />
        <h2 className="etudeker__ker-une-boutique-de-meubles--1">{"Kër, une boutique de meubles à Dakar"}</h2>
        <div className="etudeker__espace-3" aria-hidden="true" />
        <p className="etudeker__un-concept-d-application-mob-1">{"Un concept d’application mobile, du catalogue au panier."}</p>
        <div className="etudeker__espace-4" aria-hidden="true" />
        <div className="etudeker__fiche-1">
          <div className="etudeker__rangee-1">
            <div className="etudeker__info-client-1">
              <p className="etudeker__client-1">{"Client"}</p>
              <p className="etudeker__concept-personnel-1">{"Concept personnel"}</p>
            </div>
            <div className="etudeker__info-role-1">
              <p className="etudeker__role-1">{"Rôle"}</p>
              <p className="etudeker__ui-designer-1">{"UI designer"}</p>
            </div>
          </div>
          <div className="etudeker__rangee-2">
            <div className="etudeker__info-annee-1">
              <p className="etudeker__annee-1">{"Année"}</p>
              <p className="etudeker__2026-1">{"2026"}</p>
            </div>
            <div className="etudeker__info-outils-1">
              <p className="etudeker__outils-1">{"Outils"}</p>
              <p className="etudeker__figma-1">{"Figma"}</p>
            </div>
          </div>
        </div>
        <div className="etudeker__bloc-1" />
      </div>
      <div className="etudeker__section-2">
        <div className="etudeker__visuel-principal-1">
          <img className="etudeker__ecran-ker-accueil-1" src={img7e0f02} alt="Écran ker accueil" />
          <p className="etudeker__chercher-un-meuble-ou-parcou-1">{"Chercher un meuble ou parcourir par pièce."}</p>
        </div>
        <div className="etudeker__espace-5" aria-hidden="true" />
        <div className="etudeker__defilement-1">
          <p className="etudeker__01-02-1">{"01 / 02"}</p>
          <div className="etudeker__rangee-3">
            <img className="etudeker__precedent-1" src={svga0e567a8} alt="" aria-hidden="true" />
            <img className="etudeker__suivant-1" src={svg94c57f0d} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="etudeker__section-3">
        <div className="etudeker__bloc-2">
          <p className="etudeker__contexte-1">{"Contexte"}</p>
          <p className="etudeker__un-concept-d-application-mob-2">{"Un concept d’application mobile pour une boutique de meubles à Dakar."}</p>
        </div>
        <div className="etudeker__espace-6" aria-hidden="true" />
        <div className="etudeker__encart-1">
          <p className="etudeker__titre-1">{"Le besoin"}</p>
          <p className="etudeker__texte-1">{"Trouver un meuble, voir ses détails et le commander simplement, avec les moyens de paiement courants à Dakar."}</p>
        </div>
        <div className="etudeker__encart-2">
          <p className="etudeker__titre-2">{"Pourquoi ce projet"}</p>
          <p className="etudeker__texte-2">{"« Kër » veut dire « la maison » en wolof. Ce concept montre un travail d’interface autour de ce thème."}</p>
        </div>
      </div>
      <div className="etudeker__section-4">
        <p className="etudeker__demarche-1">{"Démarche"}</p>
        <div className="etudeker__espace-7" aria-hidden="true" />
        <div className="etudeker__etapes-1">
          <div className="etudeker__etape-demarche-1">
            <p className="etudeker__01-1">{"01"}</p>
            <p className="etudeker__texte-3">{"Écrans du catalogue, de la fiche produit et du panier"}</p>
          </div>
          <div className="etudeker__etape-demarche-2">
            <p className="etudeker__01-2">{"02"}</p>
            <p className="etudeker__texte-4">{"Base visuelle commune réunie dans un design system"}</p>
          </div>
          <div className="etudeker__etape-demarche-3">
            <p className="etudeker__01-3">{"03"}</p>
            <p className="etudeker__texte-5">{"Écrans reliés dans un prototype"}</p>
          </div>
        </div>
      </div>
      <div className="etudeker__section-5">
        <div className="etudeker__bloc-3">
          <p className="etudeker__livrables-1">{"Livrables"}</p>
        </div>
        <div className="etudeker__livrable-1">
          <img className="etudeker__icone-2" src={svge957ceab} alt="" aria-hidden="true" />
          <p className="etudeker__livrable-2">{"6 écrans mobiles"}</p>
        </div>
        <div className="etudeker__livrable-3">
          <img className="etudeker__icone-3" src={svge957ceab} alt="" aria-hidden="true" />
          <p className="etudeker__livrable-4">{"Design system"}</p>
        </div>
        <div className="etudeker__livrable-5">
          <img className="etudeker__icone-4" src={svge957ceab} alt="" aria-hidden="true" />
          <p className="etudeker__livrable-6">{"Prototype Figma"}</p>
        </div>
      </div>
      <div className="etudeker__section-6">
        <div className="etudeker__projet-similaire-1">
          <p className="etudeker__un-projet-similaire-1">{"Un projet similaire ?"}</p>
          <Link className="etudeker__demander-un-devis-1" to="/devis">
            <span className="etudeker__bouton-1">{"Demander un devis"}</span>
          </Link>
          <a className="etudeker__bouton-2" href={urlWhatsApp("Bonjour, je voudrais en savoir plus sur AIRA.")} target="_blank" rel="noopener noreferrer">
            <span className="etudeker__bouton-3">{"Discuter sur WhatsApp"}</span>
          </a>
        </div>
        <div className="etudeker__navigation-projets-1">
          <Link className="etudeker__projet-precedent-1" to="/travaux/jang-ia">
            <span className="etudeker__projet-precedent-2">{"Projet précédent"}</span>
            <span className="etudeker__jang-ia-application-mobile-1">{"Jàng IA · Application mobile"}</span>
          </Link>
          <Link className="etudeker__projet-suivant-1" to="/travaux/wer">
            <span className="etudeker__projet-suivant-2">{"Projet suivant"}</span>
            <span className="etudeker__wer-site-web-1">{"Wér · Site web"}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
