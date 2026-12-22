import { Link } from 'react-router-dom'
import { PROJETS } from './Mur.jsx'
import '../pages/Travaux.css'
import '../pages/Travaux-liste.css'

const TEXTES = {
  jang: ['Application mobile', 'Une application pour les adultes, de la première leçon à l’espace des formateurs.', 'projet-jang-ia-1', 'bloc-1', 'rangee-1', 'application-mobile-1', '2026-1', 'jang-ia-1', 'une-application-pour-les-adu-1'],
  ker: ['Concept UI', 'Un concept d’application mobile, du catalogue au panier.', 'projet-ker-1', 'bloc-2', 'rangee-4', 'concept-ui-1', '2026-2', 'ker-1', 'un-concept-d-application-mob-1'],
  wer: ['Site web', 'Le site d’un cabinet de santé, de la présentation à la prise de rendez-vous.', 'projet-wer-1', 'bloc-3', 'rangee-7', 'site-web-1', '2026-3', 'wer-1', 'le-site-d-un-cabinet-de-sant-1'],
  yoon: ['Application mobile', 'Une application de suivi de livraison, de la commande à la réception.', 'projet-yoon-1', 'bloc-4', 'rangee-10', 'application-mobile-2', '2026-4', 'yoon-1', 'une-application-de-suivi-de--1'],
  ndawal: ['Site web', 'Le site d’un restaurant, de la découverte du menu à la réservation.', 'projet-ndawal-1', 'bloc-5', 'rangee-13', 'site-web-2', '2026-5', 'ndawal-1', 'le-site-d-un-restaurant-de-l-1'],
  natt: ['Application mobile', 'Une application de tontine, de la création du groupe au suivi des cotisations.', 'projet-natt-1', 'bloc-6', 'rangee-16', 'application-mobile-3', '2026-6', 'natt-1', 'une-application-de-tontine-d-1'],
}

// La carte de projet de la page Travaux (téléphone), réutilisée partout.
export default function CarteProjet({ cle }) {
  const p = PROJETS.find((x) => x.cle === cle)
  const [genre, texte, carte, bloc, rangee, cGenre, cAnnee, cNom, cTexte] = TEXTES[cle]
  const c = (x) => 'travaux__' + x
  return (
    <Link className={c(carte)} to={'/travaux/' + p.slug}>
      <div className={c('visuels-' + p.visuel)}>
        {p.ecrans.map(([nom, src]) => <img key={nom} className={c('ecran-' + nom)} src={src} alt={'Écran ' + p.nom} />)}
      </div>
      <div className={c(bloc) + ' carte-projet__bloc'}>
        <div className={c(rangee)}>
          <span className={c(cGenre)}>{genre}</span>
          <span className={c(cAnnee)}>2026</span>
        </div>
        <span className={c(cNom)}>{p.nom}</span>
        <span className={c(cTexte)}>{texte}</span>
        <span className="tv-voir">Voir le projet</span>
      </div>
    </Link>
  )
}

// Bas d'une étude de cas : le projet d'avant et celui d'après.
export function Voisins({ slug }) {
  const i = PROJETS.findIndex((p) => p.slug === slug)
  const n = PROJETS.length
  return (
    <nav className="voisins" aria-label="Autres projets">
      <p className="voisins__titre">Projet précédent</p>
      <CarteProjet cle={PROJETS[(i + n - 1) % n].cle} />
      <p className="voisins__titre">Projet suivant</p>
      <CarteProjet cle={PROJETS[(i + 1) % n].cle} />
    </nav>
  )
}
