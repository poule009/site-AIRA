import { MenuFixe } from './interactions.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'
import { produitAudit } from './produitAudit.jsx'
import AuditOffre from './audit/AuditOffre.jsx'
import AuditExemple from './audit/AuditExemple.jsx'
import AuditProduit from './audit/AuditProduit.jsx'
import AuditProduitChoisi from './audit/AuditProduitChoisi.jsx'
import AuditProduitErreur from './audit/AuditProduitErreur.jsx'
import AuditContact from './audit/AuditContact.jsx'
import AuditContactErreur from './audit/AuditContactErreur.jsx'
import AuditContactWhatsapp from './audit/AuditContactWhatsapp.jsx'
import AuditContactEmail from './audit/AuditContactEmail.jsx'
import AuditContactEmailErreur from './audit/AuditContactEmailErreur.jsx'
import AuditContactEmailRempli from './audit/AuditContactEmailRempli.jsx'
import AuditEnvoyee from './audit/AuditEnvoyee.jsx'
import AuditDevis from './audit/AuditDevis.jsx'
import AuditModifier from './audit/AuditModifier.jsx'
import AuditModifierErreur from './audit/AuditModifierErreur.jsx'
import AuditModifierRempli from './audit/AuditModifierRempli.jsx'
import AuditModificationDemandee from './audit/AuditModificationDemandee.jsx'
import AuditDevisRefuse from './audit/AuditDevisRefuse.jsx'
import AuditAcompte from './audit/AuditAcompte.jsx'
import AuditAcompteAucun from './audit/AuditAcompteAucun.jsx'
import AuditAcompteErreur from './audit/AuditAcompteErreur.jsx'
import AuditAcompteOrange from './audit/AuditAcompteOrange.jsx'
import AuditAcompteVirement from './audit/AuditAcompteVirement.jsx'
import AuditAcompteWaveEnvoye from './audit/AuditAcompteWaveEnvoye.jsx'
import AuditAcompteOrangeEnvoye from './audit/AuditAcompteOrangeEnvoye.jsx'
import AuditAcompteVirementEnvoye from './audit/AuditAcompteVirementEnvoye.jsx'
import AuditSuivi from './audit/AuditSuivi.jsx'
import AuditSolde from './audit/AuditSolde.jsx'
import AuditSoldeAucun from './audit/AuditSoldeAucun.jsx'
import AuditSoldeErreur from './audit/AuditSoldeErreur.jsx'
import AuditSoldeOrange from './audit/AuditSoldeOrange.jsx'
import AuditSoldeVirement from './audit/AuditSoldeVirement.jsx'
import AuditSoldeWaveEnvoye from './audit/AuditSoldeWaveEnvoye.jsx'
import AuditSoldeOrangeEnvoye from './audit/AuditSoldeOrangeEnvoye.jsx'
import AuditSoldeVirementEnvoye from './audit/AuditSoldeVirementEnvoye.jsx'
import AuditRapport from './audit/AuditRapport.jsx'
import AuditQuestions from './audit/AuditQuestions.jsx'
import AuditQuestionsErreur from './audit/AuditQuestionsErreur.jsx'
import AuditQuestionsRempli from './audit/AuditQuestionsRempli.jsx'
import AuditQuestionsEnvoyees from './audit/AuditQuestionsEnvoyees.jsx'
import AuditCorriger from './audit/AuditCorriger.jsx'
import AuditCorrectionDemandee from './audit/AuditCorrectionDemandee.jsx'

const AuditProduitDyn = produitAudit(AuditProduit)
const AuditProduitErreurDyn = produitAudit(AuditProduitErreur, true)

export default function AuditBureau() {
  return (
    <MenuFixe>
    <Routes>
      <Route index element={<AuditOffre />} />
      <Route path="exemple" element={<AuditExemple />} />
      <Route path="produit" element={<AuditProduitDyn />} />
      <Route path="produit/choisi" element={<Navigate to="/audit/produit" replace />} />
      <Route path="produit/erreur" element={<AuditProduitErreurDyn />} />
      <Route path="contact" element={<AuditContact />} />
      <Route path="contact/erreur" element={<AuditContactErreur />} />
      <Route path="contact/whatsapp" element={<AuditContactWhatsapp />} />
      <Route path="contact/email" element={<AuditContactEmail />} />
      <Route path="contact/email-erreur" element={<AuditContactEmailErreur />} />
      <Route path="contact/email-rempli" element={<AuditContactEmailRempli />} />
      <Route path="envoyee" element={<AuditEnvoyee />} />
      <Route path="devis" element={<AuditDevis />} />
      <Route path="devis/modifier" element={<AuditModifier />} />
      <Route path="devis/modifier/erreur" element={<AuditModifierErreur />} />
      <Route path="devis/modifier/rempli" element={<AuditModifierRempli />} />
      <Route path="devis/modification-demandee" element={<AuditModificationDemandee />} />
      <Route path="devis/refuse" element={<AuditDevisRefuse />} />
      <Route path="acompte" element={<AuditAcompte />} />
      <Route path="acompte/aucun" element={<AuditAcompteAucun />} />
      <Route path="acompte/erreur" element={<AuditAcompteErreur />} />
      <Route path="acompte/orange-money" element={<AuditAcompteOrange />} />
      <Route path="acompte/virement" element={<AuditAcompteVirement />} />
      <Route path="acompte/wave-envoye" element={<AuditAcompteWaveEnvoye />} />
      <Route path="acompte/orange-money-envoye" element={<AuditAcompteOrangeEnvoye />} />
      <Route path="acompte/virement-envoye" element={<AuditAcompteVirementEnvoye />} />
      <Route path="suivi" element={<AuditSuivi />} />
      <Route path="solde" element={<AuditSolde />} />
      <Route path="solde/aucun" element={<AuditSoldeAucun />} />
      <Route path="solde/erreur" element={<AuditSoldeErreur />} />
      <Route path="solde/orange-money" element={<AuditSoldeOrange />} />
      <Route path="solde/virement" element={<AuditSoldeVirement />} />
      <Route path="solde/wave-envoye" element={<AuditSoldeWaveEnvoye />} />
      <Route path="solde/orange-money-envoye" element={<AuditSoldeOrangeEnvoye />} />
      <Route path="solde/virement-envoye" element={<AuditSoldeVirementEnvoye />} />
      <Route path="rapport" element={<AuditRapport />} />
      <Route path="questions" element={<AuditQuestions />} />
      <Route path="questions/erreur" element={<AuditQuestionsErreur />} />
      <Route path="questions/rempli" element={<AuditQuestionsRempli />} />
      <Route path="questions/envoyees" element={<AuditQuestionsEnvoyees />} />
      <Route path="corriger" element={<AuditCorriger />} />
      <Route path="correction-demandee" element={<AuditCorrectionDemandee />} />
    </Routes>
    </MenuFixe>
  )
}
