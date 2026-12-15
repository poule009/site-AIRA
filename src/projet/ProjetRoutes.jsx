import { Navigate, Route, Routes } from 'react-router-dom'
import { ProjetProvider } from './ProjetContext.jsx'
import PrototypePret from './PrototypePret.jsx'
import PrototypeEcrans from './PrototypeEcrans.jsx'
import RetoucheEnvoyee from './RetoucheEnvoyee.jsx'
import MaquettesValidees from './MaquettesValidees.jsx'
import PointsADecider from './PointsADecider.jsx'
import FicheDecision1 from './FicheDecision1.jsx'
import FicheDecision2 from './FicheDecision2.jsx'
import MesDecisions from './MesDecisions.jsx'
import DecisionsEnvoyees from './DecisionsEnvoyees.jsx'
import BilanAudit from './BilanAudit.jsx'

export default function ProjetRoutes() {
  return (
    <ProjetProvider>
      <Routes>
        <Route path="prototype" element={<PrototypePret />} />
        <Route path="prototype/ecrans" element={<PrototypeEcrans />} />
        <Route path="prototype/retouche-envoyee" element={<RetoucheEnvoyee />} />
        <Route path="maquettes-validees" element={<MaquettesValidees />} />
        <Route path="decisions" element={<PointsADecider />} />
        <Route path="decisions/point-1" element={<FicheDecision1 />} />
        <Route path="decisions/point-2" element={<FicheDecision2 />} />
        <Route path="decisions/recapitulatif" element={<MesDecisions />} />
        <Route path="decisions/envoyees" element={<DecisionsEnvoyees />} />
        <Route path="bilan" element={<BilanAudit />} />
        <Route path="*" element={<Navigate to="/mon-espace" replace />} />
      </Routes>
    </ProjetProvider>
  )
}
