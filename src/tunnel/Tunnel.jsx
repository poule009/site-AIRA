import { Navigate, Route, Routes } from 'react-router-dom'
import { useBureau } from '../bureau/useBureau.jsx'
import { TunnelProvider } from './TunnelContext.jsx'
import TunnelMobile from './TunnelMobile.jsx'
import TunnelBureau from './TunnelBureau.jsx'
import VerificationDemandee from '../devis/VerificationDemandee.jsx'
import './tunnel.css'

// Nouveau tunnel « Demander un devis » en 4 étapes, avec fourchette estimative qui se précise à chaque étape.
export default function Tunnel() {
  const bureau = useBureau()
  const Ecran = bureau ? TunnelBureau : TunnelMobile
  return (
    <TunnelProvider>
      <Routes>
        <Route index element={<Ecran page="prestation" />} />
        <Route path="ampleur" element={bureau ? <Navigate to="/devis" replace /> : <Ecran page="ampleur" />} />
        <Route path="existant" element={<Ecran page="existant" />} />
        <Route path="budget" element={<Ecran page="budget" />} />
        <Route path="besoin" element={bureau ? <Navigate to="/devis/budget" replace /> : <Ecran page="besoin" />} />
        <Route path="estimation" element={<Ecran page="estimation" />} />
        <Route path="verification" element={<VerificationDemandee />} />
        <Route path="*" element={<Navigate to="/devis" replace />} />
      </Routes>
    </TunnelProvider>
  )
}
