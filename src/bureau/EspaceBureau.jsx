import { MenuFixe } from './interactions.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'
import PrototypeBureau from './PrototypeBureau.jsx'
import { lire } from '../stockage.js'
import EspDevisPret from './espace/EspDevisPret.jsx'
import EspAcompte from './espace/EspAcompte.jsx'
import EspMaquettes from './espace/EspMaquettes.jsx'
import EspSolde from './espace/EspSolde.jsx'
import EspPrototype from './espace/EspPrototype.jsx'
import EspTermine from './espace/EspTermine.jsx'
import EspRefuse from './espace/EspRefuse.jsx'
import EspNouveau from './espace/EspNouveau.jsx'
import EspFenAcompte from './espace/EspFenAcompte.jsx'
import EspFenSolde from './espace/EspFenSolde.jsx'
import EspFenEchec from './espace/EspFenEchec.jsx'
import DemToutes from './espace/DemToutes.jsx'
import DemAVous from './espace/DemAVous.jsx'
import DemChezNous from './espace/DemChezNous.jsx'
import DemTerminees from './espace/DemTerminees.jsx'
import DemAucune from './espace/DemAucune.jsx'
import DocDocuments from './espace/DocDocuments.jsx'
import DocPdfPret from './espace/DocPdfPret.jsx'
import DocAucun from './espace/DocAucun.jsx'
import Historique from './espace/Historique.jsx'
import HistoriqueVide from './espace/HistoriqueVide.jsx'
import DetAuditAcompte from './espace/DetAuditAcompte.jsx'
import DetAuditRapport from './espace/DetAuditRapport.jsx'
import DetAuditAncien from './espace/DetAuditAncien.jsx'
import DetSiteProto from './espace/DetSiteProto.jsx'
import DetAppDevis from './espace/DetAppDevis.jsx'
import DetAppAccord from './espace/DetAppAccord.jsx'
import DetRapport from './espace/DetRapport.jsx'
import DetAuditRegler from './espace/DetAuditRegler.jsx'
import DetAuditRecu from './espace/DetAuditRecu.jsx'
import DetAuditSolde from './espace/DetAuditSolde.jsx'
import DetQuestions from './espace/DetQuestions.jsx'
import DetQuestionsEnvoyees from './espace/DetQuestionsEnvoyees.jsx'
import DvMonDevis from './espace/DvMonDevis.jsx'
import DvCode from './espace/DvCode.jsx'
import DvCodeRenvoye from './espace/DvCodeRenvoye.jsx'
import DvModifier from './espace/DvModifier.jsx'
import DvReporter from './espace/DvReporter.jsx'
import DvRefuser from './espace/DvRefuser.jsx'
import DvAccepte from './espace/DvAccepte.jsx'
import DvEnvoyee from './espace/DvEnvoyee.jsx'
import DvReportee from './espace/DvReportee.jsx'
import DvRefuse from './espace/DvRefuse.jsx'
import DvExpire from './espace/DvExpire.jsx'
import DvNumero from './espace/DvNumero.jsx'
import DvNumeroMaj from './espace/DvNumeroMaj.jsx'
import DvConsultation from './espace/DvConsultation.jsx'
import PrKer from './espace/PrKer.jsx'
import PrKerCommenter from './espace/PrKerCommenter.jsx'
import PrRetoucheEnvoyee from './espace/PrRetoucheEnvoyee.jsx'
import PrValider from './espace/PrValider.jsx'
import PrValidees from './espace/PrValidees.jsx'
import PrSalon from './espace/PrSalon.jsx'
import PrSalonCommenter from './espace/PrSalonCommenter.jsx'
import PrChambre from './espace/PrChambre.jsx'
import PrChambreCommenter from './espace/PrChambreCommenter.jsx'
import PrDeco from './espace/PrDeco.jsx'
import PrDecoCommenter from './espace/PrDecoCommenter.jsx'
import DcPoints from './espace/DcPoints.jsx'
import DcFiche1 from './espace/DcFiche1.jsx'
import DcDiscuter1 from './espace/DcDiscuter1.jsx'
import DcRefuser1 from './espace/DcRefuser1.jsx'
import DcFiche2 from './espace/DcFiche2.jsx'
import DcDiscuter2 from './espace/DcDiscuter2.jsx'
import DcRefuser2 from './espace/DcRefuser2.jsx'
import DcRecap from './espace/DcRecap.jsx'
import DcEnvoyees from './espace/DcEnvoyees.jsx'
import DcBilan from './espace/DcBilan.jsx'
import DcPartager from './espace/DcPartager.jsx'
import DcLienCopie from './espace/DcLienCopie.jsx'
import PdfAudit from './espace/PdfAudit.jsx'
import PdfSite from './espace/PdfSite.jsx'
import PdfApplication from './espace/PdfApplication.jsx'
import PdfRapport from './espace/PdfRapport.jsx'
import { exiger, codeDevis, lignesDocuments, telOk } from './espaceInter.jsx'
import AccueilBureau from '../espace/accueil/AccueilBureau.jsx'

const CodeDevisDyn = codeDevis(DvCode)
const CodeDevisRenvoyeDyn = codeDevis(DvCodeRenvoye)
const ModifierDyn = exiger(DvModifier, { bouton: /Envoyer ma demande/, type: 'modification-devis', message: 'Dites-nous ce que vous voulez modifier.' })
const NumeroDyn = exiger(DvNumero, { bouton: /Mettre à jour le numéro/, type: 'numero-maj', valide: telOk, message: 'Entrez un numéro à 9 chiffres, par exemple 77 000 00 00.' })
const QuestionsDyn = exiger(DetQuestions, { bouton: /Envoyer mes questions/, type: 'questions-rapport', message: 'Écrivez au moins une question.' })
const RetoucheOpts = { bouton: /Envoyer la retouche/, type: 'retouche-prototype', message: 'Décrivez la retouche souhaitée.' }
const CommenterDyn = exiger(PrKerCommenter, RetoucheOpts)
const SalonCommenterDyn = exiger(PrSalonCommenter, RetoucheOpts)
const ChambreCommenterDyn = exiger(PrChambreCommenter, RetoucheOpts)
const DecoCommenterDyn = exiger(PrDecoCommenter, RetoucheOpts)
const DiscuterOpts = { bouton: /Envoyer ma question/, type: 'decision-question', message: 'Écrivez votre question.' }
const Discuter1Dyn = exiger(DcDiscuter1, DiscuterOpts)
const Discuter2Dyn = exiger(DcDiscuter2, DiscuterOpts)

const EspDevisPretD = lignesDocuments(EspDevisPret)
const EspAcompteD = lignesDocuments(EspAcompte)
const EspMaquettesD = lignesDocuments(EspMaquettes)
const EspSoldeD = lignesDocuments(EspSolde)
const EspPrototypeD = lignesDocuments(EspPrototype)
const EspTermineD = lignesDocuments(EspTermine)
const ETATS = { devis: EspDevisPretD, acompte: EspAcompteD, maquettes: EspMaquettesD, solde: EspSoldeD, prototype: EspPrototypeD, termine: EspTermineD, refuse: EspRefuse, nouveau: EspNouveau }

// « Mon espace » affiche l'état mémorisé de la demande (devis prêt par défaut) ; les actions de l'utilisateur le font avancer.
function Accueil() {
  return <AccueilBureau />
}

export default function EspaceBureau() {
  return (
    <MenuFixe>
    <Routes>
      <Route index element={<Accueil />} />
      <Route path="etat/devis" element={<AccueilBureau etat="devis" />} />
      <Route path="etat/acompte" element={<AccueilBureau etat="acompte" />} />
      <Route path="etat/maquettes" element={<AccueilBureau etat="maquettes" />} />
      <Route path="etat/solde" element={<AccueilBureau etat="solde" />} />
      <Route path="etat/prototype" element={<AccueilBureau etat="prototype" />} />
      <Route path="etat/termine" element={<AccueilBureau etat="termine" />} />
      <Route path="etat/refuse" element={<AccueilBureau etat="refuse" />} />
      <Route path="etat/nouveau" element={<AccueilBureau etat="nouveau" />} />
      <Route path="etat/acompte/payer" element={<EspFenAcompte />} />
      <Route path="etat/solde/regler" element={<EspFenSolde />} />
      <Route path="etat/acompte/echec" element={<EspFenEchec />} />
      <Route path="demandes" element={<DemToutes />} />
      <Route path="demandes/a-vous" element={<DemAVous />} />
      <Route path="demandes/chez-nous" element={<DemChezNous />} />
      <Route path="demandes/terminees" element={<DemTerminees />} />
      <Route path="demandes/vide" element={<DemAucune />} />
      <Route path="documents" element={<DocDocuments />} />
      <Route path="documents/pdf-pret" element={<DocPdfPret />} />
      <Route path="documents/vide" element={<DocAucun />} />
      <Route path="historique" element={<Historique />} />
      <Route path="historique/vide" element={<HistoriqueVide />} />
      <Route path="demande/audit-acompte" element={<DetAuditAcompte />} />
      <Route path="demande/audit-rapport" element={<DetAuditRapport />} />
      <Route path="demande/audit-ancien" element={<DetAuditAncien />} />
      <Route path="demande/site-prototype" element={<DetSiteProto />} />
      <Route path="demande/app-devis" element={<DetAppDevis />} />
      <Route path="demande/app-accord" element={<DetAppAccord />} />
      <Route path="demande/rapport" element={<DetRapport />} />
      <Route path="demande/audit-regler" element={<DetAuditRegler />} />
      <Route path="demande/audit-recu" element={<DetAuditRecu />} />
      <Route path="demande/audit-solde" element={<DetAuditSolde />} />
      <Route path="demande/questions" element={<QuestionsDyn />} />
      <Route path="demande/questions-envoyees" element={<DetQuestionsEnvoyees />} />
      <Route path="devis" element={<DvMonDevis />} />
      <Route path="devis/code" element={<CodeDevisDyn />} />
      <Route path="devis/code-renvoye" element={<CodeDevisRenvoyeDyn />} />
      <Route path="devis/modifier" element={<ModifierDyn />} />
      <Route path="devis/reporter" element={<DvReporter />} />
      <Route path="devis/refuser" element={<DvRefuser />} />
      <Route path="devis/accepte" element={<DvAccepte />} />
      <Route path="devis/envoyee" element={<DvEnvoyee />} />
      <Route path="devis/reportee" element={<DvReportee />} />
      <Route path="devis/refuse" element={<DvRefuse />} />
      <Route path="devis/expire" element={<DvExpire />} />
      <Route path="devis/numero" element={<NumeroDyn />} />
      <Route path="devis/numero-maj" element={<DvNumeroMaj />} />
      <Route path="devis/consultation" element={<DvConsultation />} />
      <Route path="prototype" element={<PrototypeBureau />} />
      <Route path="prototype/commenter" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/retouche-envoyee" element={<PrRetoucheEnvoyee />} />
      <Route path="prototype/valider" element={<PrValider />} />
      <Route path="prototype/validees" element={<PrValidees />} />
      <Route path="prototype/salon" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/salon/commenter" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/chambre" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/chambre/commenter" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/deco" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="prototype/deco/commenter" element={<Navigate to="/mon-espace/prototype" replace />} />
      <Route path="decisions" element={<DcPoints />} />
      <Route path="decisions/point-1" element={<DcFiche1 />} />
      <Route path="decisions/point-1/discuter" element={<Discuter1Dyn />} />
      <Route path="decisions/point-1/refuser" element={<DcRefuser1 />} />
      <Route path="decisions/point-2" element={<DcFiche2 />} />
      <Route path="decisions/point-2/discuter" element={<Discuter2Dyn />} />
      <Route path="decisions/point-2/refuser" element={<DcRefuser2 />} />
      <Route path="decisions/recapitulatif" element={<DcRecap />} />
      <Route path="decisions/envoyees" element={<DcEnvoyees />} />
      <Route path="decisions/bilan" element={<DcBilan />} />
      <Route path="decisions/bilan/partager" element={<DcPartager />} />
      <Route path="decisions/bilan/lien-copie" element={<DcLienCopie />} />
      <Route path="documents/pdf/audit" element={<PdfAudit />} />
      <Route path="documents/pdf/site" element={<PdfSite />} />
      <Route path="documents/pdf/application" element={<PdfApplication />} />
      <Route path="documents/pdf/rapport" element={<PdfRapport />} />
    </Routes>
    </MenuFixe>
  )
}
