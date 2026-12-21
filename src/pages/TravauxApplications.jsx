import { Link } from 'react-router-dom'
import img1674f3 from '../assets/img/1674f3053d.png'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img32a078 from '../assets/img/32a078127b.png'
import img376860 from '../assets/img/3768609ee9.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img8fea62 from '../assets/img/8fea62dd96.webp'
import imga1499c from '../assets/img/a1499c79f3.png'
import imge1ec4a from '../assets/img/e1ec4af1f9.png'
import imgff7442 from '../assets/img/ff7442b3f1.png'
import svg32469f0e from '../assets/svg/vector-32469f0e.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import svg7fd101ab from '../assets/svg/icone-7fd101ab.svg'
import './TravauxApplications.css'

export default function TravauxApplications() {
  return (
    <main className="travauxapplications__racine">
      <div className="travauxapplications__section-1">
        <p className="travauxapplications__travaux-1">{"Travaux"}</p>
        <h2 className="travauxapplications__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</h2>
      </div>
      <div className="travauxapplications__section-2">
        <div className="travauxapplications__filtres-1">
          <div className="travauxapplications__pastilles-1">
            <Link className="travauxapplications__filtre-tous-1" to="/travaux">
              <span className="travauxapplications__tous-1">{"Tous"}</span>
            </Link>
            <Link className="travauxapplications__filtre-sites-1" to="/travaux/sites">
              <span className="travauxapplications__sites-1">{"Sites"}</span>
            </Link>
            <Link className="travauxapplications__filtre-applications-1" to="/travaux/applications">
              <span className="travauxapplications__applications-1">{"Applications"}</span>
            </Link>
          </div>
          <p className="travauxapplications__4-projets-1">{"4 projets"}</p>
        </div>
        <Link className="travauxapplications__projet-jang-ia-1" to="/travaux/jang-ia">
          <div className="travauxapplications__visuels-1">
            <img className="travauxapplications__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
            <img className="travauxapplications__ecran-jang-carte-1" src={img376860} alt="Écran jang carte" />
            <img className="travauxapplications__ecran-jang-cours-1" src={imgff7442} alt="Écran jang cours" />
          </div>
          <div className="travauxapplications__bloc-1">
            <div className="travauxapplications__rangee-1">
              <span className="travauxapplications__application-mobile-1">{"Application mobile"}</span>
              <span className="travauxapplications__2026-1">{"2026"}</span>
            </div>
            <span className="travauxapplications__jang-ia-1">{"Jàng IA"}</span>
            <span className="travauxapplications__une-application-pour-les-adu-1">{"Une application pour les adultes, de la première leçon à l’espace des formateurs."}</span>
            <div className="travauxapplications__espace-1" aria-hidden="true" />
            <div className="travauxapplications__rangee-2">
              <div className="travauxapplications__rangee-3">
                <span className="travauxapplications__voir-le-detail-1">{"Voir le détail"}</span>
                <img className="travauxapplications__icone-1" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
        <Link className="travauxapplications__projet-ker-1" to="/travaux/ker">
          <div className="travauxapplications__visuels-2">
            <img className="travauxapplications__ecran-ker-bienvenue-1" src={img7e18b1} alt="Écran ker bienvenue" />
            <img className="travauxapplications__ecran-ker-produit-1" src={img8fea62} alt="Écran ker produit" />
          </div>
          <div className="travauxapplications__bloc-2">
            <div className="travauxapplications__rangee-4">
              <span className="travauxapplications__concept-ui-1">{"Concept UI"}</span>
              <span className="travauxapplications__2026-2">{"2026"}</span>
            </div>
            <span className="travauxapplications__ker-1">{"Kër"}</span>
            <span className="travauxapplications__un-concept-d-application-mob-1">{"Un concept d’application mobile, du catalogue au panier."}</span>
            <div className="travauxapplications__espace-2" aria-hidden="true" />
            <div className="travauxapplications__rangee-5">
              <div className="travauxapplications__rangee-6">
                <span className="travauxapplications__voir-le-detail-2">{"Voir le détail"}</span>
                <img className="travauxapplications__icone-2" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
        <Link className="travauxapplications__projet-yoon-1" to="/travaux/yoon">
          <div className="travauxapplications__visuels-3">
            <img className="travauxapplications__ecran-yoon1-1" src={img32a078} alt="Écran yoon1" />
            <img className="travauxapplications__ecran-yoon2-1" src={imga1499c} alt="Écran yoon2" />
          </div>
          <div className="travauxapplications__bloc-3">
            <div className="travauxapplications__rangee-7">
              <span className="travauxapplications__application-mobile-2">{"Application mobile"}</span>
              <span className="travauxapplications__2026-3">{"2026"}</span>
            </div>
            <span className="travauxapplications__yoon-1">{"Yoon"}</span>
            <span className="travauxapplications__une-application-de-suivi-de--1">{"Une application de suivi de livraison, de la commande à la réception."}</span>
            <div className="travauxapplications__espace-3" aria-hidden="true" />
            <div className="travauxapplications__rangee-8">
              <div className="travauxapplications__rangee-9">
                <span className="travauxapplications__voir-le-detail-3">{"Voir le détail"}</span>
                <img className="travauxapplications__icone-3" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
        <Link className="travauxapplications__projet-natt-1" to="/travaux/natt">
          <div className="travauxapplications__visuels-4">
            <img className="travauxapplications__ecran-natt1-1" src={imge1ec4a} alt="Écran natt1" />
            <img className="travauxapplications__ecran-natt2-1" src={img1674f3} alt="Écran natt2" />
          </div>
          <div className="travauxapplications__bloc-4">
            <div className="travauxapplications__rangee-10">
              <span className="travauxapplications__application-mobile-3">{"Application mobile"}</span>
              <span className="travauxapplications__2026-4">{"2026"}</span>
            </div>
            <span className="travauxapplications__natt-1">{"Natt"}</span>
            <span className="travauxapplications__une-application-de-tontine-d-1">{"Une application de tontine, de la création du groupe au suivi des cotisations."}</span>
            <div className="travauxapplications__espace-4" aria-hidden="true" />
            <div className="travauxapplications__rangee-11">
              <div className="travauxapplications__rangee-12">
                <span className="travauxapplications__voir-le-detail-4">{"Voir le détail"}</span>
                <img className="travauxapplications__icone-4" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
      </div>
      <div className="travauxapplications__section-3">
        <h2 className="travauxapplications__de-votre-idee-a-la-decision-1">{"De votre idée à la décision."}</h2>
        <div className="travauxapplications__espace-5" aria-hidden="true" />
        <div className="travauxapplications__parcours-1">
          <div className="travauxapplications__bloc-5">
            <div className="travauxapplications__rangee-13">
              <h3 className="travauxapplications__vous-expliquez-1">{"Vous expliquez"}</h3>
            </div>
            <div className="travauxapplications__rangee-14">
              <h3 className="travauxapplications__vous-recevez-un-devis-1">{"Vous recevez un devis"}</h3>
            </div>
            <div className="travauxapplications__rangee-15">
              <h3 className="travauxapplications__des-utilisateurs-testent-1">{"Des utilisateurs testent"}</h3>
            </div>
            <div className="travauxapplications__rangee-16">
              <h3 className="travauxapplications__vous-decidez-1">{"Vous décidez"}</h3>
            </div>
          </div>
          <div className="travauxapplications__vague-verticale-1">
            <img className="travauxapplications__vector-1" src={svg32469f0e} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="travauxapplications__section-4">
        <h2 className="travauxapplications__votre-design-selon-votre-bud-1">{"Votre design selon votre budget."}</h2>
        <div className="travauxapplications__espace-6" aria-hidden="true" />
        <Link className="travauxapplications__calculer-un-prix-1" to="/devis">
          <span className="travauxapplications__calculer-un-prix-2">{"Calculer un prix"}</span>
          <img className="travauxapplications__icone-5" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
        <Link className="travauxapplications__audit-ux-express-1" to="/audit">
          <span className="travauxapplications__audit-ux-express-2">{"Audit UX express"}</span>
          <img className="travauxapplications__icone-6" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
