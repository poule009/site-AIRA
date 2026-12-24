import { Link } from 'react-router-dom'
import Accordeon from '../components/Accordeon.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img4ddebf from '../assets/img/4ddebf7fe3.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img80f9bd from '../assets/img/80f9bdd93c.webp'
import imgc6d8b4 from '../assets/img/c6d8b42924.webp'
import svg45f2c0c6 from '../assets/svg/vector-45f2c0c6.svg'
import svgdb7d3fbf from '../assets/svg/icone-db7d3fbf.svg'
import Planche from './Planche.jsx'
import './Offres.css'

export default function Offres() {
  return (
    <main className="offres__racine">
      <div className="offres__section-1">
        <h1 className="offres__nos-offres-1">{"Nos offres."}</h1>
        <div className="offres__trait-en-vague-1">
          <img className="offres__vector-1" src={svg45f2c0c6} alt="" aria-hidden="true" />
        </div>
        <div className="offres__espace-1" aria-hidden="true" />
      </div>
      <div className="offres__choisir-une-offre-1">
        <a className="offres__ligne-maquettes-de-site-1" href="#offre-maquettes-de-site" onClick={(e) => { e.preventDefault(); document.getElementById("offre-maquettes-de-site")?.scrollIntoView({ behavior: 'smooth' }) }}>
          <div className="offres__nom-et-delai-1">
            <span className="offres__maquettes-de-site-1">{"Maquettes de site"}</span>
            <span className="offres__des-6-jours-ouvres-1">{"Dès 6 jours ouvrés"}</span>
          </div>
          <span className="offres__des-150-000-fcfa-1">{"Dès 63 750 FCFA"}</span>
        </a>
        <a className="offres__ligne-maquettes-d-applicatio-1" href="#offre-maquettes-d-application" onClick={(e) => { e.preventDefault(); document.getElementById("offre-maquettes-d-application")?.scrollIntoView({ behavior: 'smooth' }) }}>
          <div className="offres__nom-et-delai-2">
            <span className="offres__maquettes-d-application-1">{"Maquettes"}<br />{"d’application"}</span>
            <span className="offres__des-7-jours-ouvres-1">{"Dès 7 jours ouvrés"}</span>
          </div>
          <span className="offres__des-200-000-fcfa-1">{"Dès 127 500 FCFA"}</span>
        </a>
        <a className="offres__ligne-audit-ux-express-1" href="#offre-audit-ux-express" onClick={(e) => { e.preventDefault(); document.getElementById("offre-audit-ux-express")?.scrollIntoView({ behavior: 'smooth' }) }}>
          <div className="offres__nom-et-delai-3">
            <span className="offres__audit-ux-express-1">{"Audit UX express"}</span>
            <span className="offres__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés"}</span>
          </div>
          <span className="offres__200-000-fcfa-1">{"200 000 FCFA"}</span>
        </a>
        <a className="offres__ligne-audit-ux-express-1" href="#offre-design-system" onClick={(e) => { e.preventDefault(); document.getElementById("offre-design-system")?.scrollIntoView({ behavior: 'smooth' }) }}>
          <div className="offres__nom-et-delai-3">
            <span className="offres__audit-ux-express-1">{"Création de"}<br />{"design system"}</span>
            <span className="offres__rapport-en-5-jours-ouvres-1">{"Composants réutilisables"}</span>
          </div>
          <span className="offres__200-000-fcfa-1">{"Dès 200 000 FCFA"}</span>
        </a>
      </div>
      <div className="offres__bandeau-zone-1">
        <div className="offres__bandeau-prix-1">
          <p className="offres__voyez-votre-prix-avant-de-la-1">{"Voyez votre estimation avant de laisser vos coordonnées."}</p>
          <Link className="offres__bouton-1" to="/devis">
            <span className="offres__bouton-2">{"Estimer mon projet"}</span>
          </Link>
          <p className="offres__bandeau-note">{"Fourchette immédiate. Montants sans création de logo, charte ni design system."}</p>
        </div>
      </div>
      <div className="offres__offres-zone-1">
        <div className="offres__offre-maquettes-de-site-1" id="offre-maquettes-de-site">
          <h2 className="offres__maquettes-de-site-2">{"Maquettes de site"}</h2>
          <div className="offres__espace-2" aria-hidden="true" />
          <p className="offres__vous-lancez-ou-refaites-un-s-1">{"Vous lancez ou refaites un site."}</p>
          <div className="offres__espace-3" aria-hidden="true" />
          <p className="offres__des-150-000-fcfa-2">{"Dès 63 750 FCFA"}</p>
          <p className="offres__3-pages-simples-ordinateur-e-1">{"Pour 1 à 5 écrans simples"}</p>
          <p className="offres__des-6-jours-ouvres-2">{"Dès 6 jours ouvrés"}</p>
          <div className="offres__espace-4" aria-hidden="true" />
          <Link className="offres__bouton-3" to="/devis">
            <span className="offres__bouton-4">{"Demander ce devis"}</span>
          </Link>
          <div className="offres__espace-5" aria-hidden="true" />
          <DetailCentre className="offres__detail-site-1" titre="Ce que vous recevez" contenu="Les maquettes des écrans validés, pour ordinateur et mobile, prêtes pour vos développeurs." />
          <div className="offres__espace-6" aria-hidden="true" />
          <div className="offres__illustration-site-1">
            <div className="offres__fenetre-1">
              <div className="offres__forme-1" />
              <div className="offres__point-1" />
              <div className="offres__point-2" />
              <div className="offres__point-3" />
              <h3 className="offres__ker-1">{"Kër"}</h3>
              <p className="offres__salon-chambre-deco-1">{"Salon   Chambre   Déco"}</p>
              <div className="offres__photo-1" role="img" aria-label="Photo" style={{ backgroundImage: `url(${img7e18b1})` }} />
              <div className="offres__voile-1" />
              <p className="offres__votre-maison-en-plus-beau-1">{"Votre maison,"}<br />{"en plus beau."}</p>
              <div className="offres__bouton-5" />
              <div className="offres__produit-1" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
              <div className="offres__produit-2" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
              <div className="offres__produit-3" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
              <p className="offres__decouvrir-1">{"Découvrir"}</p>
            </div>
          </div>
        </div>
        <div className="offres__offre-maquettes-d-applicatio-1" id="offre-maquettes-d-application">
          <h2 className="offres__maquettes-d-application-2">{"Maquettes"}<br />{"d’application"}</h2>
          <div className="offres__espace-7" aria-hidden="true" />
          <p className="offres__vos-developpeurs-attendent-l-1">{"Vos développeurs attendent les écrans."}</p>
          <div className="offres__espace-8" aria-hidden="true" />
          <p className="offres__des-200-000-fcfa-2">{"Dès 127 500 FCFA"}</p>
          <p className="offres__8-ecrans-simples-sur-mobile-1">{"Pour 1 à 5 écrans intermédiaires"}</p>
          <p className="offres__des-7-jours-ouvres-2">{"Dès 7 jours ouvrés"}</p>
          <div className="offres__espace-9" aria-hidden="true" />
          <Link className="offres__bouton-6" to="/devis">
            <span className="offres__bouton-7">{"Demander ce devis"}</span>
          </Link>
          <div className="offres__espace-10" aria-hidden="true" />
          <DetailCentre className="offres__detail-application-1" titre="Ce que vous recevez" contenu="Les écrans de l’application validés ensemble, prêts à développer." />
          <div className="offres__espace-11" aria-hidden="true" />
          <div className="offres__illustration-application-1">
            <img className="offres__ecran-jang-chemin-1" src={img80f9bd} alt="Écran jang chemin" />
            <img className="offres__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
          </div>
        </div>
        <div className="offres__offre-audit-ux-express-1" id="offre-audit-ux-express">
          <h2 className="offres__audit-ux-express-2">{"Audit UX express"}</h2>
          <div className="offres__espace-12" aria-hidden="true" />
          <p className="offres__votre-produit-existe-mais-se-1">{"Votre produit existe, mais ses utilisateurs s’y perdent."}</p>
          <div className="offres__espace-13" aria-hidden="true" />
          <p className="offres__200-000-fcfa-2">{"200 000 FCFA"}</p>
          <p className="offres__les-problemes-classes-par-pr-1">{"Les problèmes classés par priorité"}</p>
          <p className="offres__rapport-en-5-jours-ouvres-2">{"Rapport en 5 jours ouvrés"}</p>
          <div className="offres__espace-14" aria-hidden="true" />
          <Link className="offres__bouton-8" to="/audit">
            <span className="offres__bouton-9">{"Voir l’audit express"}</span>
          </Link>
          <div className="offres__espace-15" aria-hidden="true" />
          <p className="offres__a-partir-de-votre-accord-de--1">{"Délais comptés à partir de votre accord, de la première moitié payée et des accès donnés."}</p>
          <div className="offres__espace-16" aria-hidden="true" />
          <div className="offres__illustration-audit-1">
            <img className="offres__ecran-ker-panier-1" src={img4ddebf} alt="Écran ker panier" />
            <div className="offres__repere-1-1">
              <p className="offres__1-1">{"1"}</p>
            </div>
            <div className="offres__repere-2-1">
              <p className="offres__2-1">{"2"}</p>
            </div>
            <div className="offres__note-1-1">
              <p className="offres__point-1-1">{"Point 1"}</p>
              <p className="offres__a-corriger-d-abord-1">{"À corriger d’abord"}</p>
            </div>
            <div className="offres__note-2-1">
              <p className="offres__point-2-1">{"Point 2"}</p>
              <p className="offres__a-corriger-ensuite-1">{"À corriger ensuite"}</p>
            </div>
          </div>
        </div>
        <div className="offres__offre-maquettes-d-applicatio-1" id="offre-design-system">
          <h2 className="offres__maquettes-d-application-2">{"Création de"}<br />{"design system"}</h2>
          <div className="offres__espace-7" aria-hidden="true" />
          <p className="offres__vos-developpeurs-attendent-l-1">{"Vos pages ne se ressemblent pas entre elles."}</p>
          <div className="offres__espace-8" aria-hidden="true" />
          <p className="offres__des-200-000-fcfa-2">{"Dès 200 000 FCFA"}</p>
          <p className="offres__8-ecrans-simples-sur-mobile-1">{"Pour 1 à 5 écrans simples"}</p>
          <div className="offres__espace-9" aria-hidden="true" />
          <Link className="offres__bouton-6" to="/devis" state={{ prestation: 'design-system' }}>
            <span className="offres__bouton-7">{"Demander ce devis"}</span>
          </Link>
          <div className="offres__espace-10" aria-hidden="true" />
          <DetailCentre className="offres__detail-application-1" titre="Ce que vous recevez" contenu="Les couleurs, les typographies et les composants réutilisables, avec leurs règles d’utilisation, dans un fichier Figma." />
          <div className="offres__espace-11" aria-hidden="true" />
          <Planche />
        </div>
      </div>
      <div className="offres__section-2">
        <h2 className="offres__compris-avec-vos-maquettes-1">{"Compris avec vos maquettes."}</h2>
        <div className="offres__espace-17" aria-hidden="true" />
        <div className="offres__inclus">
          <div className="offres__inclus-liste">
            <p className="offres__inclus-ligne"><img src={svgdb7d3fbf} alt="" aria-hidden="true" width="14" height="14" />{"Un prototype cliquable"}</p>
            <p className="offres__inclus-ligne"><img src={svgdb7d3fbf} alt="" aria-hidden="true" width="14" height="14" />{"Un guide pour les développeurs"}</p>
            <p className="offres__inclus-ligne"><img src={svgdb7d3fbf} alt="" aria-hidden="true" width="14" height="14" />{"Le fichier Figma source"}</p>
            <p className="offres__inclus-ligne"><img src={svgdb7d3fbf} alt="" aria-hidden="true" width="14" height="14" />{"Un tour de retours, nos erreurs corrigées gratuitement"}</p>
          </div>
          <div className="offres__inclus-options">
            <p className="offres__inclus-titre">{"En option, sur demande"}</p>
            <p className="offres__option-ligne"><span>{"Charte graphique"}</span><strong>{"150 000 FCFA"}</strong></p>
            <p className="offres__option-ligne"><span>{"Logo"}</span><strong>{"100 000 FCFA"}</strong></p>
            <p className="offres__option-ligne"><span>{"Design system"}</span><strong>{"200 000 FCFA"}</strong></p>
          </div>
        </div>
        <div className="offres__espace-18" aria-hidden="true" />
        <DetailCentre className="offres__detail-non-compris-1" titre="Ce qui n’est pas compris" contenu="Le développement, l’hébergement, le nom de domaine, les textes, les photos, la recherche et les tests. Logo, charte et design system : en option, sur demande. Un écran ajouté après validation a son propre devis." />
      </div>
      <div className="offres__section-3">
        <h2 className="offres__deux-options-1">{"Deux options."}</h2>
        <div className="offres__option-tests-avec-5-utilisat-1">
          <p className="offres__tests-avec-5-utilisateurs-1">{"Tests avec 5 utilisateurs"}</p>
          <p className="offres__160-000-fcfa-1">{"160 000 FCFA"}</p>
          <p className="offres__hors-dedommagement-des-parti-1">{"Hors dédommagement des participants et corrections après les tests."}</p>
        </div>
        <div className="offres__option-recherche-utilisateur-1">
          <p className="offres__recherche-utilisateur-1">{"Recherche utilisateur"}</p>
          <p className="offres__40-000-fcfa-par-jour-1">{"40 000 FCFA par jour"}</p>
          <p className="offres__inutile-si-vous-avez-deja-vo-1">{"Inutile si vous avez déjà vos données. Un designer confirme le nombre de jours."}</p>
        </div>
      </div>
      <div className="offres__section-4">
        <h2 className="offres__vos-questions-1">{"Vos questions."}</h2>
        <div className="offres__espace-19" aria-hidden="true" />
        <div className="offres__bloc-7">
          <Accordeon className="offres__question-comment-le-prix-est-1" question="Comment le prix est-il calculé ?" reponse="Vous voyez d’abord une fourchette (± 15 %). Écran simple : 25 000 FCFA. Intermédiaire : 50 000. Complexe : 90 000. Seulement si vous demandez leur création : logo 100 000, charte 150 000, design system 200 000. Délai urgent : + 20 %." />
          <Accordeon className="offres__question-quand-le-prix-devie-1" question="Quand le prix devient-il ferme ?" reponse="Vous recevez d’abord une estimation. Le prix devient ferme quand vous validez la liste des écrans. Si un designer doit confirmer un point, le prix devient ferme après votre accord." />
          <Accordeon className="offres__question-et-apres-le-tour-de-1" question="Et après le tour de retours ?" reponse="Le travail en plus coûte 40 000 FCFA par jour. La correction de nos erreurs reste gratuite." />
        </div>
        <div className="offres__espace-20" aria-hidden="true" />
        <p className="offres__delais-indicatifs-hors-reche-1">{"Délais indicatifs, hors recherche et tests."}</p>
      </div>
    </main>
  )
}
