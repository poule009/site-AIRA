import { MenuFixe } from './interactions.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'
import { produitAudit } from './produitAudit.jsx'
import AuditOffre from './audit/AuditOffre.jsx'
import AuditExemple from './audit/AuditExemple.jsx'
import AuditProduit from './audit/AuditProduit.jsx'
import AuditProduitChoisi from './audit/AuditProduitChoisi.jsx'
import AuditProduitErreur from './audit/AuditProduitErreur.jsx'
import AuditContactEmail from './audit/AuditContactEmail.jsx'
import AuditContactEmailErreur from './audit/AuditContactEmailErreur.jsx'
import AuditEnvoyee from './audit/AuditEnvoyee.jsx'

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
      <Route path="contact" element={<Navigate to="/audit/contact/email" replace />} />
      <Route path="contact/erreur" element={<Navigate to="/audit/contact/email-erreur" replace />} />
      <Route path="contact/whatsapp" element={<Navigate to="/audit/contact/email" replace />} />
      <Route path="contact/email" element={<AuditContactEmail />} />
      <Route path="contact/email-erreur" element={<AuditContactEmailErreur />} />
      <Route path="contact/email-rempli" element={<Navigate to="/audit/contact/email" replace />} />
      <Route path="envoyee" element={<AuditEnvoyee />} />
      {/* Anciens écrans de démonstration (devis, paiement, suivi, rapport) : le vrai suivi est dans Mon espace. */}
      {['devis/*', 'acompte/*', 'suivi', 'solde/*', 'rapport', 'questions/*', 'corriger', 'correction-demandee'].map((p) => <Route key={p} path={p} element={<Navigate to="/mon-espace" replace />} />)}
    </Routes>
    </MenuFixe>
  )
}
