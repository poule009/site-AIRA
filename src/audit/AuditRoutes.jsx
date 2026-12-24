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
      {/* Anciens écrans de démonstration (devis, paiement, suivi, rapport) : le vrai suivi est dans Mon espace. */}
      {['devis/*', 'acompte/*', 'suivi', 'solde/*', 'rapport', 'questions/*', 'corriger', 'correction-demandee'].map((p) => <Route key={p} path={p} element={<Navigate to="/mon-espace" replace />} />)}
        <Route path="*" element={<Navigate to="/audit" replace />} />
      </Routes>
    </AuditProvider>
  )
}
