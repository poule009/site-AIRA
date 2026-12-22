import { lazy } from 'react'
import { adaptatif } from './useBureau.jsx'
import { interactionsAccueil, interactionsTravaux, avecBoutons, liensProjets } from './interactions.jsx'
import Accueil from '../pages/Accueil.jsx'
import AccueilB from './pages/Accueil.jsx'

// Seul l'accueil est chargé d'emblée ; les autres pages arrivent quand on les ouvre.
const Offres = lazy(() => import('../pages/Offres.jsx'))
const Travaux = lazy(() => import('../pages/Travaux.jsx'))
const EtudeJangIA = lazy(() => import('../pages/EtudeJangIA.jsx'))
const EtudeKer = lazy(() => import('../pages/EtudeKer.jsx'))
const EtudeWer = lazy(() => import('../pages/EtudeWer.jsx'))
const EtudeYoon = lazy(() => import('../pages/EtudeYoon.jsx'))
const EtudeNdawal = lazy(() => import('../pages/EtudeNdawal.jsx'))
const EtudeNatt = lazy(() => import('../pages/EtudeNatt.jsx'))
const APropos = lazy(() => import('../pages/APropos.jsx'))
const OffresB = lazy(() => import('./pages/Offres.jsx').then((m) => ({ default: avecBoutons(m.default) })))
const TravauxB = lazy(() => import('./pages/Travaux.jsx').then((m) => ({ default: avecBoutons(interactionsTravaux(m.default)) })))
const EtudeJangIAB = lazy(() => import('./pages/EtudeJangIA.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/natt', '/travaux/ker')) })))
const EtudeKerB = lazy(() => import('./pages/EtudeKer.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/jang-ia', '/travaux/wer')) })))
const EtudeWerB = lazy(() => import('./pages/EtudeWer.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/ker', '/travaux/yoon')) })))
const EtudeYoonB = lazy(() => import('./pages/EtudeYoon.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/wer', '/travaux/ndawal')) })))
const EtudeNdawalB = lazy(() => import('./pages/EtudeNdawal.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/yoon', '/travaux/natt')) })))
const EtudeNatB = lazy(() => import('./pages/EtudeNatt.jsx').then((m) => ({ default: avecBoutons(liensProjets(m.default, '/travaux/ndawal', '/travaux/jang-ia')) })))
const AProposB = lazy(() => import('./pages/APropos.jsx').then((m) => ({ default: avecBoutons(m.default) })))

export const AccueilA = adaptatif(Accueil, avecBoutons(interactionsAccueil(AccueilB)))
export const OffresA = adaptatif(Offres, OffresB)
export const TravauxA = adaptatif(Travaux, TravauxB)
export const EtudeJangIAA = adaptatif(EtudeJangIA, EtudeJangIAB)
export const EtudeKerA = adaptatif(EtudeKer, EtudeKerB)
export const EtudeWerA = adaptatif(EtudeWer, EtudeWerB)
export const EtudeYoonA = adaptatif(EtudeYoon, EtudeYoonB)
export const EtudeNdawalA = adaptatif(EtudeNdawal, EtudeNdawalB)
export const EtudeNattA = adaptatif(EtudeNatt, EtudeNatB)
export const AProposA = adaptatif(APropos, AProposB)

// Pages publiques qui existent en version ordinateur (elles portent leur propre en-tête et pied de page).
export const CHEMINS_BUREAU = ['/', '/offres', '/travaux', '/travaux/sites', '/travaux/applications', '/travaux/jang-ia', '/travaux/ker', '/travaux/wer', '/travaux/yoon', '/travaux/ndawal', '/travaux/natt', '/a-propos']

// Une fois l'accueil affiché, les autres pages sont téléchargées en avance : on passe de l'une à l'autre sans attente.
const enAvance = () => {
  if (window.matchMedia('(min-width: 1100px)').matches) {
    import('./pages/Offres.jsx'); import('./pages/Travaux.jsx'); import('./pages/APropos.jsx')
    import('./pages/EtudeJangIA.jsx'); import('./pages/EtudeKer.jsx'); import('./pages/EtudeWer.jsx')
    import('./pages/EtudeYoon.jsx'); import('./pages/EtudeNdawal.jsx'); import('./pages/EtudeNatt.jsx')
  } else {
    import('../pages/Offres.jsx'); import('../pages/Travaux.jsx'); import('../pages/APropos.jsx')
    import('../pages/EtudeJangIA.jsx'); import('../pages/EtudeKer.jsx'); import('../pages/EtudeWer.jsx')
    import('../pages/EtudeYoon.jsx'); import('../pages/EtudeNdawal.jsx'); import('../pages/EtudeNatt.jsx')
  }
  import('../tunnel/Tunnel.jsx'); import('../monespace/MonEspace.jsx'); import('../audit/AuditRoutes.jsx')
}
window.addEventListener('load', () => setTimeout(enAvance, 800), { once: true })
