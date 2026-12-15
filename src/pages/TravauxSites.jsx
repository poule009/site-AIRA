import { Link } from 'react-router-dom'
import img067f4c from '../assets/img/067f4cf2cb.png'
import img19bfd5 from '../assets/img/19bfd5481f.png'
import svg32469f0e from '../assets/svg/vector-32469f0e.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import svg7fd101ab from '../assets/svg/icone-7fd101ab.svg'
import './TravauxSites.css'

export default function TravauxSites() {
  return (
    <main className="travauxsites__racine">
      <div className="travauxsites__section-1">
        <p className="travauxsites__travaux-1">{"Travaux"}</p>
        <h2 className="travauxsites__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</h2>
      </div>
      <div className="travauxsites__section-2">
        <div className="travauxsites__filtres-1">
          <div className="travauxsites__pastilles-1">
            <Link className="travauxsites__filtre-tous-1" to="/travaux">
              <span className="travauxsites__tous-1">{"Tous"}</span>
            </Link>
            <Link className="travauxsites__filtre-sites-1" to="/travaux/sites">
              <span className="travauxsites__sites-1">{"Sites"}</span>
            </Link>
            <Link className="travauxsites__filtre-applications-1" to="/travaux/applications">
              <span className="travauxsites__applications-1">{"Applications"}</span>
            </Link>
          </div>
          <p className="travauxsites__2-projets-1">{"2 projets"}</p>
        </div>
        <Link className="travauxsites__projet-wer-1" to="/travaux/wer">
          <div className="travauxsites__visuels-1">
            <img className="travauxsites__ecran-werd-1" src={img067f4c} alt="Écran werD" />
          </div>
          <div className="travauxsites__bloc-1">
            <div className="travauxsites__rangee-1">
              <span className="travauxsites__site-web-1">{"Site web"}</span>
              <span className="travauxsites__2026-1">{"2026"}</span>
            </div>
            <span className="travauxsites__wer-1">{"Wér"}</span>
            <span className="travauxsites__le-site-d-un-cabinet-de-sant-1">{"Le site d’un cabinet de santé, de la présentation à la prise de rendez-vous."}</span>
            <div className="travauxsites__espace-1" aria-hidden="true" />
            <div className="travauxsites__rangee-2">
              <div className="travauxsites__rangee-3">
                <span className="travauxsites__voir-le-detail-1">{"Voir le détail"}</span>
                <img className="travauxsites__icone-1" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
        <Link className="travauxsites__projet-ndawal-1" to="/travaux/ndawal">
          <div className="travauxsites__visuels-2">
            <img className="travauxsites__ecran-ndawald-1" src={img19bfd5} alt="Écran ndawalD" />
          </div>
          <div className="travauxsites__bloc-2">
            <div className="travauxsites__rangee-4">
              <span className="travauxsites__site-web-2">{"Site web"}</span>
              <span className="travauxsites__2026-2">{"2026"}</span>
            </div>
            <span className="travauxsites__ndawal-1">{"Ndawal"}</span>
            <span className="travauxsites__le-site-d-un-restaurant-de-l-1">{"Le site d’un restaurant, de la découverte du menu à la réservation."}</span>
            <div className="travauxsites__espace-2" aria-hidden="true" />
            <div className="travauxsites__rangee-5">
              <div className="travauxsites__rangee-6">
                <span className="travauxsites__voir-le-detail-2">{"Voir le détail"}</span>
                <img className="travauxsites__icone-2" src={svg7fd101ab} alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
      </div>
      <div className="travauxsites__section-3">
        <h2 className="travauxsites__de-votre-idee-a-la-decision-1">{"De votre idée à la décision."}</h2>
        <div className="travauxsites__espace-3" aria-hidden="true" />
        <div className="travauxsites__parcours-1">
          <div className="travauxsites__bloc-3">
            <div className="travauxsites__rangee-7">
              <h3 className="travauxsites__vous-expliquez-1">{"Vous expliquez"}</h3>
            </div>
            <div className="travauxsites__rangee-8">
              <h3 className="travauxsites__vous-recevez-un-devis-1">{"Vous recevez un devis"}</h3>
            </div>
            <div className="travauxsites__rangee-9">
              <h3 className="travauxsites__des-utilisateurs-testent-1">{"Des utilisateurs testent"}</h3>
            </div>
            <div className="travauxsites__rangee-10">
              <h3 className="travauxsites__vous-decidez-1">{"Vous décidez"}</h3>
            </div>
          </div>
          <div className="travauxsites__vague-verticale-1">
            <img className="travauxsites__vector-1" src={svg32469f0e} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="travauxsites__section-4">
        <h2 className="travauxsites__votre-design-selon-votre-bud-1">{"Votre design selon votre budget."}</h2>
        <div className="travauxsites__espace-4" aria-hidden="true" />
        <Link className="travauxsites__calculer-un-prix-1" to="/devis">
          <span className="travauxsites__calculer-un-prix-2">{"Calculer un prix"}</span>
          <img className="travauxsites__icone-3" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
        <Link className="travauxsites__audit-ux-express-1" to="/audit">
          <span className="travauxsites__audit-ux-express-2">{"Audit UX express"}</span>
          <img className="travauxsites__icone-4" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
