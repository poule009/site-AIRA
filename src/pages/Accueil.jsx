import { Link } from 'react-router-dom'
import Demonstration from '../components/Demonstration.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import PreuveSociale from '../components/PreuveSociale.jsx'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img4ddebf from '../assets/img/4ddebf7fe3.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img80f9bd from '../assets/img/80f9bdd93c.webp'
import imgc6d8b4 from '../assets/img/c6d8b42924.webp'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg32469f0e from '../assets/svg/vector-32469f0e.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg57de2e43 from '../assets/svg/vector-57de2e43.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import svg9189586d from '../assets/svg/vector-9189586d.svg'
import svgdb7d3fbf from '../assets/svg/icone-db7d3fbf.svg'
import './Offres.css'
import './Accueil.css'
import CarteProjet from '../travaux/CarteProjet.jsx'

export default function Accueil() {
  return (
    <main className="accueil__racine">
      <div className="accueil__section-1">
        <h1 className="accueil__trouver-ce-qui-bloque-dessin-1">{"Trouver ce qui"}<br />{"bloque."}<br />{"Dessiner ce qui"}<br />{"coule."}</h1>
        <div className="accueil__trait-en-vague-1">
          <img className="accueil__vector-1" src={svg57de2e43} alt="" aria-hidden="true" />
        </div>
        <div className="accueil__espace-1" aria-hidden="true" />
        <p className="accueil__pour-les-agences-tech-concev-1">{"Pour les agences tech."}<br />{"Concevez, testez, corrigez."}</p>
        <div className="accueil__espace-2" aria-hidden="true" />
        <Link className="accueil__bouton-1" to="/devis">
          <span className="accueil__bouton-2">{"Démarrer mon projet"}</span>
        </Link>
      </div>
      <div className="accueil__vague-de-section-1">
        <img className="accueil__vector-2" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="accueil__realisations-1">
        <div className="accueil__section-3">
          <h2 className="accueil__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</h2>
        </div>
        <div className="accueil__section-4">
          <CarteProjet cle="jang" />
          <CarteProjet cle="ker" />
        </div>
      </div>
      <div className="accueil__vague-de-section-1">
        <img className="accueil__vector-2" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="accueil__section-2">
        <h2 className="accueil__un-detail-peut-tout-bloquer-1">{"Un détail peut tout bloquer."}</h2>
        <div className="accueil__espace-3" aria-hidden="true" />
        <Demonstration className="accueil__demonstration-1" />
      </div>
      <div className="accueil__vague-de-section-2">
        <img className="accueil__vector-3" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="accueil__confiance">
        <PreuveSociale />
      </div>
      <div className="accueil__vague-de-section-2">
        <img className="accueil__vector-3" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="accueil__titre-des-offres-1">
        <h2 className="accueil__nos-offres-1">{"Nos offres."}</h2>
        <div className="accueil__trait-en-vague-2"><img className="accueil__vector-4" src={svg9189586d} alt="" aria-hidden="true" /></div>
      </div>
      <div className="offres__choisir-une-offre-1">
        <Link className="offres__ligne-maquettes-de-site-1" to="/offres">
          <div className="offres__nom-et-delai-1">
            <span className="offres__maquettes-de-site-1">{"Maquettes de site"}</span>
            <span className="offres__des-6-jours-ouvres-1">{"Dès 6 jours ouvrés"}</span>
          </div>
          <span className="offres__des-150-000-fcfa-1">{"Dès 63 750 FCFA"}</span>
        </Link>
        <Link className="offres__ligne-maquettes-d-applicatio-1" to="/offres">
          <div className="offres__nom-et-delai-2">
            <span className="offres__maquettes-d-application-1">{"Maquettes"}<br />{"d’application"}</span>
            <span className="offres__des-7-jours-ouvres-1">{"Dès 7 jours ouvrés"}</span>
          </div>
          <span className="offres__des-200-000-fcfa-1">{"Dès 127 500 FCFA"}</span>
        </Link>
        <Link className="offres__ligne-audit-ux-express-1" to="/offres">
          <div className="offres__nom-et-delai-3">
            <span className="offres__audit-ux-express-1">{"Audit UX express"}</span>
            <span className="offres__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés"}</span>
          </div>
          <span className="offres__200-000-fcfa-1">{"200 000 FCFA"}</span>
        </Link>
        <Link className="offres__ligne-audit-ux-express-1" to="/offres">
          <div className="offres__nom-et-delai-3">
            <span className="offres__audit-ux-express-1">{"Création de"}<br />{"design system"}</span>
            <span className="offres__rapport-en-5-jours-ouvres-1">{"Composants réutilisables"}</span>
          </div>
          <span className="offres__200-000-fcfa-1">{"Dès 200 000 FCFA"}</span>
        </Link>
      </div>
      <div style={{ display: "flex", justifyContent: "center", padding: "8px 24px 48px" }}>
        <Link className="accueil__bouton-1" to="/offres"><span className="accueil__bouton-2">{"Voir les offres"}</span></Link>
      </div>
      <div className="accueil__section-6">
        <h2 className="accueil__de-votre-idee-a-la-decision-1">{"De votre idée à la décision."}</h2>
        <div className="accueil__espace-23" aria-hidden="true" />
        <div className="accueil__parcours-1">
          <div className="accueil__bloc-9">
            <div className="accueil__rangee-7">
              <h3 className="accueil__vous-expliquez-1">{"Vous expliquez"}</h3>
            </div>
            <div className="accueil__rangee-8">
              <h3 className="accueil__vous-recevez-un-devis-1">{"Vous recevez un devis"}</h3>
            </div>
            <div className="accueil__rangee-9">
              <h3 className="accueil__des-utilisateurs-testent-1">{"Des utilisateurs testent"}</h3>
            </div>
            <div className="accueil__rangee-10">
              <h3 className="accueil__vous-decidez-1">{"Vous décidez"}</h3>
            </div>
          </div>
          <div className="accueil__vague-verticale-1">
            <img className="accueil__vector-5" src={svg32469f0e} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="accueil__section-7">
        <h2 className="accueil__votre-design-selon-votre-bud-1">{"Votre design selon votre budget."}</h2>
        <div className="accueil__espace-24" aria-hidden="true" />
        <Link className="accueil__calculer-un-prix-1" to="/devis">
          <span className="accueil__calculer-un-prix-2">{"Calculer un prix"}</span>
          <img className="accueil__icone-8" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
        <Link className="accueil__audit-ux-express-2" to="/audit">
          <span className="accueil__audit-ux-express-3">{"Audit UX express"}</span>
          <img className="accueil__icone-9" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
