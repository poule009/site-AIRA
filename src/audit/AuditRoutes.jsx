import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useTarifAudit } from './tarifAudit.js'
import { useBureau } from '../bureau/useBureau.jsx'
import AuditBureau from '../bureau/AuditBureau.jsx'
import { AuditProvider } from './AuditContext.jsx'
import OffreAudit from './OffreAudit.jsx'
import ExempleRapport from './ExempleRapport.jsx'
import ProduitAudit from './ProduitAudit.jsx'
import ContactAudit from './ContactAudit.jsx'
import AuditEnvoyee from './AuditEnvoyee.jsx'
import DevisAudit from './DevisAudit.jsx'
import ModifierDevisAudit from './ModifierDevisAudit.jsx'
import ModificationDemandee from './ModificationDemandee.jsx'
import DevisRefuse from './DevisRefuse.jsx'
import AcompteAudit from './AcompteAudit.jsx'
import SuiviAudit from './SuiviAudit.jsx'
import SoldeAudit from './SoldeAudit.jsx'
import RapportAudit from './RapportAudit.jsx'
import QuestionsAudit from './QuestionsAudit.jsx'
import QuestionsEnvoyees from './QuestionsEnvoyees.jsx'
import CorrigerAudit from './CorrigerAudit.jsx'
import CorrectionDemandee from './CorrectionDemandee.jsx'

export default function AuditRoutes({ onMenu }) {
  const bureau = useBureau()
  useTarifAudit(useLocation().pathname, bureau)
  if (bureau) return <AuditBureau />
  return (
    <AuditProvider>
      <Routes>
        <Route index element={<OffreAudit onMenu={onMenu} />} />
        <Route path="exemple" element={<ExempleRapport onMenu={onMenu} />} />
        <Route path="produit" element={<ProduitAudit onMenu={onMenu} />} />
        <Route path="contact" element={<ContactAudit onMenu={onMenu} />} />
        <Route path="envoyee" element={<AuditEnvoyee onMenu={onMenu} />} />
        <Route path="devis" element={<DevisAudit onMenu={onMenu} />} />
        <Route path="devis/modifier" element={<ModifierDevisAudit onMenu={onMenu} />} />
        <Route path="devis/modification-demandee" element={<ModificationDemandee onMenu={onMenu} />} />
        <Route path="devis/refuse" element={<DevisRefuse onMenu={onMenu} />} />
        <Route path="acompte" element={<AcompteAudit onMenu={onMenu} />} />
        <Route path="suivi" element={<SuiviAudit onMenu={onMenu} />} />
        <Route path="solde" element={<SoldeAudit onMenu={onMenu} />} />
        <Route path="rapport" element={<RapportAudit onMenu={onMenu} />} />
        <Route path="questions" element={<QuestionsAudit onMenu={onMenu} />} />
        <Route path="questions/envoyees" element={<QuestionsEnvoyees onMenu={onMenu} />} />
        <Route path="corriger" element={<CorrigerAudit onMenu={onMenu} />} />
        <Route path="correction-demandee" element={<CorrectionDemandee onMenu={onMenu} />} />
        <Route path="*" element={<Navigate to="/audit" replace />} />
      </Routes>
    </AuditProvider>
  )
}
