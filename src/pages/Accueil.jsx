import { Link } from 'react-router-dom'
import Demonstration from '../components/Demonstration.jsx'
import DetailCentre from '../components/DetailCentre.jsx'
import PreuveSociale from '../components/PreuveSociale.jsx'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img376860 from '../assets/img/3768609ee9.webp'
import img4ddebf from '../assets/img/4ddebf7fe3.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img80f9bd from '../assets/img/80f9bdd93c.png'
import img8fea62 from '../assets/img/8fea62dd96.webp'
import imgc6d8b4 from '../assets/img/c6d8b42924.webp'
import imgff7442 from '../assets/img/ff7442b3f1.png'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg32469f0e from '../assets/svg/vector-32469f0e.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg57de2e43 from '../assets/svg/vector-57de2e43.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import svg7fd101ab from '../assets/svg/icone-7fd101ab.svg'
import svg9189586d from '../assets/svg/vector-9189586d.svg'
import svgdb7d3fbf from '../assets/svg/icone-db7d3fbf.svg'
import './Accueil.css'

export default function Accueil() {
  return (
    <main className="accueil__racine">
      <div className="accueil__section-1">
        <h2 className="accueil__trouver-ce-qui-bloque-dessin-1">{"Trouver ce qui"}<br />{"bloque."}<br />{"Dessiner ce qui"}<br />{"coule."}</h2>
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
      <div className="accueil__section-2">
        <h2 className="accueil__un-detail-peut-tout-bloquer-1">{"Un détail peut tout bloquer."}</h2>
        <div className="accueil__espace-3" aria-hidden="true" />
        <Demonstration className="accueil__demonstration-1" />
      </div>
      <div className="accueil__vague-de-section-2">
        <img className="accueil__vector-3" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="accueil__realisations-1">
        <div className="accueil__section-3">
          <h2 className="accueil__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</h2>
        </div>
        <div className="accueil__section-4">
          <Link className="accueil__projet-jang-ia-1" to="/travaux/jang-ia">
            <div className="accueil__visuels-1">
              <img className="accueil__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
              <img className="accueil__ecran-jang-carte-1" src={img376860} alt="Écran jang carte" />
              <img className="accueil__ecran-jang-cours-1" src={imgff7442} alt="Écran jang cours" />
            </div>
            <div className="accueil__bloc-1">
              <div className="accueil__rangee-1">
                <span className="accueil__application-mobile-1">{"Application mobile"}</span>
                <span className="accueil__2026-1">{"2026"}</span>
              </div>
              <span className="accueil__jang-ia-1">{"Jàng IA"}</span>
              <span className="accueil__une-application-pour-les-adu-1">{"Une application pour les adultes, de la première leçon à l’espace des formateurs."}</span>
              <div className="accueil__espace-4" aria-hidden="true" />
              <div className="accueil__rangee-2">
                <div className="accueil__rangee-3">
                  <span className="accueil__voir-le-detail-1">{"Voir le détail"}</span>
                  <img className="accueil__icone-1" src={svg7fd101ab} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Link>
          <Link className="accueil__projet-ker-1" to="/travaux/ker">
            <div className="accueil__visuels-2">
              <img className="accueil__ecran-ker-bienvenue-1" src={img7e18b1} alt="Écran ker bienvenue" />
              <img className="accueil__ecran-ker-produit-1" src={img8fea62} alt="Écran ker produit" />
            </div>
            <div className="accueil__bloc-2">
              <div className="accueil__rangee-4">
                <span className="accueil__concept-ui-1">{"Concept UI"}</span>
                <span className="accueil__2026-2">{"2026"}</span>
              </div>
              <span className="accueil__ker-1">{"Kër"}</span>
              <span className="accueil__un-concept-d-application-mob-1">{"Un concept d’application mobile, du catalogue au panier."}</span>
              <div className="accueil__espace-5" aria-hidden="true" />
              <div className="accueil__rangee-5">
                <div className="accueil__rangee-6">
                  <span className="accueil__voir-le-detail-2">{"Voir le détail"}</span>
                  <img className="accueil__icone-2" src={svg7fd101ab} alt="" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <PreuveSociale />
      <div className="accueil__titre-des-offres-1">
        <h2 className="accueil__nos-offres-1">{"Nos offres."}</h2>
        <div className="accueil__trait-en-vague-2">
          <img className="accueil__vector-4" src={svg9189586d} alt="" aria-hidden="true" />
        </div>
      </div>
      <div className="accueil__offre-maquettes-de-site-1" id="offre-maquettes-de-site">
        <h2 className="accueil__maquettes-de-site-1">{"Maquettes de site"}</h2>
        <div className="accueil__espace-6" aria-hidden="true" />
        <p className="accueil__vous-lancez-ou-refaites-un-s-1">{"Vous lancez ou refaites un site."}</p>
        <div className="accueil__espace-7" aria-hidden="true" />
        <p className="accueil__des-150-000-fcfa-1">{"Dès 150 000 FCFA"}</p>
        <p className="accueil__3-pages-simples-ordinateur-e-1">{"3 pages simples, ordinateur et mobile"}</p>
        <p className="accueil__des-6-jours-ouvres-1">{"Dès 6 jours ouvrés*"}</p>
        <div className="accueil__espace-8" aria-hidden="true" />
        <Link className="accueil__bouton-3" to="/devis">
          <span className="accueil__bouton-4">{"Demander ce devis"}</span>
        </Link>
        <div className="accueil__espace-9" aria-hidden="true" />
        <DetailCentre className="accueil__detail-site-1" titre="Ce que vous recevez" contenu="Les maquettes des écrans validés, pour ordinateur et mobile, prêtes pour vos développeurs." />
        <div className="accueil__espace-10" aria-hidden="true" />
        <div className="accueil__illustration-site-1">
          <div className="accueil__fenetre-1">
            <div className="accueil__forme-1" />
            <div className="accueil__point-1" />
            <div className="accueil__point-2" />
            <div className="accueil__point-3" />
            <h3 className="accueil__ker-2">{"Kër"}</h3>
            <p className="accueil__salon-chambre-deco-1">{"Salon   Chambre   Déco"}</p>
            <div className="accueil__photo-1" role="img" aria-label="Photo" style={{ backgroundImage: `url(${img7e18b1})` }} />
            <div className="accueil__voile-1" />
            <p className="accueil__votre-maison-en-plus-beau-1">{"Votre maison,"}<br />{"en plus beau."}</p>
            <div className="accueil__bouton-5" />
            <div className="accueil__produit-1" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
            <div className="accueil__produit-2" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
            <div className="accueil__produit-3" role="img" aria-label="Produit" style={{ backgroundImage: `url(${imgc6d8b4})` }} />
            <p className="accueil__decouvrir-1">{"Découvrir"}</p>
          </div>
        </div>
      </div>
      <div className="accueil__offre-maquettes-d-applicatio-1" id="offre-maquettes-d-application">
        <h2 className="accueil__maquettes-d-application-1">{"Maquettes"}<br />{"d’application"}</h2>
        <div className="accueil__espace-11" aria-hidden="true" />
        <p className="accueil__vos-developpeurs-attendent-l-1">{"Vos développeurs attendent les écrans."}</p>
        <div className="accueil__espace-12" aria-hidden="true" />
        <p className="accueil__des-200-000-fcfa-1">{"Dès 200 000 FCFA"}</p>
        <p className="accueil__8-ecrans-simples-sur-mobile-1">{"8 écrans simples sur mobile"}</p>
        <p className="accueil__des-7-jours-ouvres-1">{"Dès 7 jours ouvrés*"}</p>
        <div className="accueil__espace-13" aria-hidden="true" />
        <Link className="accueil__bouton-6" to="/devis">
          <span className="accueil__bouton-7">{"Demander ce devis"}</span>
        </Link>
        <div className="accueil__espace-14" aria-hidden="true" />
        <DetailCentre className="accueil__detail-application-1" titre="Ce que vous recevez" contenu="Les écrans de l’application validés ensemble, prêts à développer." />
        <div className="accueil__espace-15" aria-hidden="true" />
        <div className="accueil__illustration-application-1">
          <img className="accueil__ecran-jang-chemin-1" src={img80f9bd} alt="Écran jang chemin" />
          <img className="accueil__ecran-jang-parler-2" src={img27efb4} alt="Écran jang parler" />
        </div>
      </div>
      <div className="accueil__offre-audit-ux-express-1" id="offre-audit-ux-express">
        <h2 className="accueil__audit-ux-express-1">{"Audit UX express"}</h2>
        <div className="accueil__espace-16" aria-hidden="true" />
        <p className="accueil__votre-produit-existe-mais-se-1">{"Votre produit existe, mais ses utilisateurs s’y perdent."}</p>
        <div className="accueil__espace-17" aria-hidden="true" />
        <p className="accueil__200-000-fcfa-1">{"200 000 FCFA"}</p>
        <p className="accueil__les-problemes-classes-par-pr-1">{"Les problèmes classés par priorité"}</p>
        <p className="accueil__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés*"}</p>
        <div className="accueil__espace-18" aria-hidden="true" />
        <Link className="accueil__bouton-8" to="/audit">
          <span className="accueil__bouton-9">{"Voir l’audit express"}</span>
        </Link>
        <div className="accueil__espace-19" aria-hidden="true" />
        <p className="accueil__a-partir-de-votre-accord-de--1">{"*À partir de votre accord, de la première moitié payée et des accès donnés."}</p>
        <div className="accueil__espace-20" aria-hidden="true" />
        <div className="accueil__illustration-audit-1">
          <img className="accueil__ecran-ker-panier-1" src={img4ddebf} alt="Écran ker panier" />
          <div className="accueil__repere-1-1">
            <p className="accueil__1-1">{"1"}</p>
          </div>
          <div className="accueil__repere-2-1">
            <p className="accueil__2-1">{"2"}</p>
          </div>
          <div className="accueil__note-1-1">
            <p className="accueil__point-1-1">{"Point 1"}</p>
            <p className="accueil__a-corriger-d-abord-1">{"À corriger d’abord"}</p>
          </div>
          <div className="accueil__note-2-1">
            <p className="accueil__point-2-1">{"Point 2"}</p>
            <p className="accueil__a-corriger-ensuite-1">{"À corriger ensuite"}</p>
          </div>
        </div>
      </div>
      <div className="accueil__note-des-delais-1">
        <p className="accueil__delais-indicatifs-hors-reche-1">{"* Délais indicatifs, hors recherche et tests."}</p>
      </div>
      <div className="accueil__section-5">
        <h2 className="accueil__compris-avec-vos-maquettes-1">{"Compris avec vos maquettes."}</h2>
        <div className="accueil__espace-21" aria-hidden="true" />
        <div className="accueil__bloc-3">
          <div className="accueil__ligne-comprise-1">
            <img className="accueil__icone-3" src={svgdb7d3fbf} alt="" aria-hidden="true" />
            <div className="accueil__bloc-4">
              <p className="accueil__livrable-1">{"Un prototype cliquable"}</p>
            </div>
          </div>
          <div className="accueil__ligne-comprise-2">
            <img className="accueil__icone-4" src={svgdb7d3fbf} alt="" aria-hidden="true" />
            <div className="accueil__bloc-5">
              <p className="accueil__livrable-2">{"Un guide pour les développeurs"}</p>
              <p className="accueil__detail-1">{"Couleurs, textes, composants. Créé pour vous si besoin : 200 000 FCFA."}</p>
            </div>
          </div>
          <div className="accueil__ligne-comprise-3">
            <img className="accueil__icone-5" src={svgdb7d3fbf} alt="" aria-hidden="true" />
            <div className="accueil__bloc-6">
              <p className="accueil__livrable-3">{"Le fichier Figma source"}</p>
            </div>
          </div>
          <div className="accueil__ligne-comprise-4">
            <img className="accueil__icone-6" src={svgdb7d3fbf} alt="" aria-hidden="true" />
            <div className="accueil__bloc-7">
              <p className="accueil__livrable-4">{"Un tour de retours"}</p>
              <p className="accueil__detail-2">{"Nos erreurs sont toujours corrigées gratuitement."}</p>
            </div>
          </div>
          <div className="accueil__ligne-comprise-5">
            <img className="accueil__icone-7" src={svgdb7d3fbf} alt="" aria-hidden="true" />
            <div className="accueil__bloc-8">
              <p className="accueil__livrable-5">{"Votre charte et votre logo"}</p>
              <p className="accueil__detail-3">{"Si vous n’en avez pas, nous les créons : charte 150 000, logo 100 000 FCFA."}</p>
            </div>
          </div>
        </div>
        <div className="accueil__espace-22" aria-hidden="true" />
        <DetailCentre className="accueil__detail-non-compris-1" titre="Ce qui n’est pas compris" contenu="Le développement, l’hébergement, le nom de domaine, les textes, les photos, la recherche et les tests. Logo, charte et design system : en option, si vous n’en avez pas. Un écran ajouté après validation a son propre devis." />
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
