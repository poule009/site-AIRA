import { MenuFixe } from './interactions.jsx'
import { fenetre } from './fenetres.jsx'
import { aideSaisie, aideAttente } from './aideDevis.jsx'
import { Route, Routes } from 'react-router-dom'
import DevisType from './devis/DevisType.jsx'
import DevisChanger from './devis/DevisChanger.jsx'
import DevisTypeAmelioration from './devis/DevisTypeAmelioration.jsx'
import SiteCompose from './devis/SiteCompose.jsx'
import AppCompose from './devis/AppCompose.jsx'
import SiteProposition from './devis/SiteProposition.jsx'
import AppProposition from './devis/AppProposition.jsx'
import SiteOffre from './devis/SiteOffre.jsx'
import AppOffre from './devis/AppOffre.jsx'
import AideSite from './devis/AideSite.jsx'
import AideSiteSaisie from './devis/AideSiteSaisie.jsx'
import AideSiteVocal from './devis/AideSiteVocal.jsx'
import AideSiteAttente from './devis/AideSiteAttente.jsx'
import AideApp from './devis/AideApp.jsx'
import AideAppSaisie from './devis/AideAppSaisie.jsx'
import AideAppVocal from './devis/AideAppVocal.jsx'
import AideAppAttente from './devis/AideAppAttente.jsx'
import FenAutrePage from './devis/FenAutrePage.jsx'
import FenAutrePageSaisie from './devis/FenAutrePageSaisie.jsx'
import FenAutreEcran from './devis/FenAutreEcran.jsx'
import FenAutreEcranSaisie from './devis/FenAutreEcranSaisie.jsx'
import FenOptions from './devis/FenOptions.jsx'
import FenCalcul from './devis/FenCalcul.jsx'
import FenCoordonnees from './devis/FenCoordonnees.jsx'
import FenCoordonneesRemplies from './devis/FenCoordonneesRemplies.jsx'
import FenCoordonneesEmail from './devis/FenCoordonneesEmail.jsx'
import FenCoordonneesErreur from './devis/FenCoordonneesErreur.jsx'
import FenValide from './devis/FenValide.jsx'
import FenValideEmail from './devis/FenValideEmail.jsx'
import DevisVerification from './devis/DevisVerification.jsx'
import { composeur } from './composeur.jsx'

const OptionsDyn = fenetre(FenOptions, 'options')
const CalculDyn = fenetre(FenCalcul, 'retour')
const AutrePageDyn = fenetre(FenAutrePage, 'autre')
const AutrePageSaisieDyn = fenetre(FenAutrePageSaisie, 'autre')
const AutreEcranDyn = fenetre(FenAutreEcran, 'autre')
const AutreEcranSaisieDyn = fenetre(FenAutreEcranSaisie, 'autre')
const CoordDyn = fenetre(FenCoordonnees, 'coordonnees')
const CoordRempliesDyn = fenetre(FenCoordonneesRemplies, 'coordonnees')
const CoordEmailDyn = fenetre(FenCoordonneesEmail, 'coordonnees')
const CoordErreurDyn = fenetre(FenCoordonneesErreur, 'coordonnees')
const ValideDyn = fenetre(FenValide, 'valide')
const ValideEmailDyn = fenetre(FenValideEmail, 'valide-email')

const AideSiteDyn = aideSaisie(AideSite, 'site')
const AideSiteSaisieDyn = aideSaisie(AideSiteSaisie, 'site')
const AideSiteVocalDyn = aideSaisie(AideSiteVocal, 'site')
const AideSiteAttenteDyn = aideAttente(AideSiteAttente, 'site')
const AideAppDyn = aideSaisie(AideApp, 'application')
const AideAppSaisieDyn = aideSaisie(AideAppSaisie, 'application')
const AideAppVocalDyn = aideSaisie(AideAppVocal, 'application')
const AideAppAttenteDyn = aideAttente(AideAppAttente, 'application')

const SiteDyn = composeur(SiteProposition, 'site')
const SiteDynVide = composeur(SiteProposition, 'site', true)
const AppDyn = composeur(AppProposition, 'application')
const AppDynVide = composeur(AppProposition, 'application', true)

export default function DevisBureau() {
  return (
    <MenuFixe>
    <Routes>
      <Route index element={<DevisType />} />
      <Route path="amelioration" element={<DevisChanger />} />
      <Route path="amelioration/type" element={<DevisTypeAmelioration />} />
      <Route path="site" element={<SiteDynVide />} />
      <Route path="application" element={<AppDynVide />} />
      <Route path="site/proposition" element={<SiteDyn />} />
      <Route path="application/proposition" element={<AppDyn />} />
      <Route path="site/offre" element={<SiteOffre />} />
      <Route path="application/offre" element={<AppOffre />} />
      <Route path="aide/site" element={<AideSiteDyn />} />
      <Route path="aide/site/saisie" element={<AideSiteSaisieDyn />} />
      <Route path="aide/site/vocal" element={<AideSiteVocalDyn />} />
      <Route path="aide/site/attente" element={<AideSiteAttenteDyn />} />
      <Route path="aide/application" element={<AideAppDyn />} />
      <Route path="aide/application/saisie" element={<AideAppSaisieDyn />} />
      <Route path="aide/application/vocal" element={<AideAppVocalDyn />} />
      <Route path="aide/application/attente" element={<AideAppAttenteDyn />} />
      <Route path="site/autre" element={<AutrePageDyn />} />
      <Route path="site/autre/saisie" element={<AutrePageSaisieDyn />} />
      <Route path="application/autre" element={<AutreEcranDyn />} />
      <Route path="application/autre/saisie" element={<AutreEcranSaisieDyn />} />
      <Route path="options" element={<OptionsDyn />} />
      <Route path="calcul" element={<CalculDyn />} />
      <Route path="coordonnees" element={<CoordDyn />} />
      <Route path="coordonnees/remplies" element={<CoordRempliesDyn />} />
      <Route path="coordonnees/email" element={<CoordEmailDyn />} />
      <Route path="coordonnees/erreur" element={<CoordErreurDyn />} />
      <Route path="valide" element={<ValideDyn />} />
      <Route path="valide/email" element={<ValideEmailDyn />} />
      <Route path="verification" element={<DevisVerification />} />
    </Routes>
    </MenuFixe>
  )
}
