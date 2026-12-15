import { adaptatif } from './useBureau.jsx'
import { interactionsAccueil, interactionsTravaux, avecBoutons, liensProjets } from './interactions.jsx'
import Accueil from '../pages/Accueil.jsx'
import Offres from '../pages/Offres.jsx'
import Travaux from '../pages/Travaux.jsx'
import EtudeJangIA from '../pages/EtudeJangIA.jsx'
import EtudeKer from '../pages/EtudeKer.jsx'
import EtudeWer from '../pages/EtudeWer.jsx'
import EtudeYoon from '../pages/EtudeYoon.jsx'
import EtudeNdawal from '../pages/EtudeNdawal.jsx'
import EtudeNatt from '../pages/EtudeNatt.jsx'
import APropos from '../pages/APropos.jsx'
import AccueilB from './pages/Accueil.jsx'
import OffresB from './pages/Offres.jsx'
import TravauxB from './pages/Travaux.jsx'
import EtudeJangIAB from './pages/EtudeJangIA.jsx'
import EtudeKerB from './pages/EtudeKer.jsx'
import EtudeWerB from './pages/EtudeWer.jsx'
import EtudeYoonB from './pages/EtudeYoon.jsx'
import EtudeNdawalB from './pages/EtudeNdawal.jsx'
import EtudeNatB from './pages/EtudeNatt.jsx'
import AProposB from './pages/APropos.jsx'

export const AccueilA = adaptatif(Accueil, avecBoutons(interactionsAccueil(AccueilB)))
export const OffresA = adaptatif(Offres, avecBoutons(OffresB))
export const TravauxA = adaptatif(Travaux, avecBoutons(interactionsTravaux(TravauxB)))
export const EtudeJangIAA = adaptatif(EtudeJangIA, avecBoutons(liensProjets(EtudeJangIAB, '/travaux/natt', '/travaux/ker')))
export const EtudeKerA = adaptatif(EtudeKer, avecBoutons(liensProjets(EtudeKerB, '/travaux/jang-ia', '/travaux/wer')))
export const EtudeWerA = adaptatif(EtudeWer, avecBoutons(liensProjets(EtudeWerB, '/travaux/ker', '/travaux/yoon')))
export const EtudeYoonA = adaptatif(EtudeYoon, avecBoutons(liensProjets(EtudeYoonB, '/travaux/wer', '/travaux/ndawal')))
export const EtudeNdawalA = adaptatif(EtudeNdawal, avecBoutons(liensProjets(EtudeNdawalB, '/travaux/yoon', '/travaux/natt')))
export const EtudeNattA = adaptatif(EtudeNatt, avecBoutons(liensProjets(EtudeNatB, '/travaux/ndawal', '/travaux/jang-ia')))
export const AProposA = adaptatif(APropos, avecBoutons(AProposB))

// Pages publiques qui existent en version ordinateur (elles portent leur propre en-tête et pied de page).
export const CHEMINS_BUREAU = ['/', '/offres', '/travaux', '/travaux/jang-ia', '/travaux/ker', '/travaux/wer', '/travaux/yoon', '/travaux/ndawal', '/travaux/natt', '/a-propos']
