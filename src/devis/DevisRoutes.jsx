import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { DevisProvider, useAide } from './DevisContext.jsx'
import EtapeType from './EtapeType.jsx'
import EtapeAmelioration from './EtapeAmelioration.jsx'
import EtapeTypeAmelioration from './EtapeTypeAmelioration.jsx'
import CompositionSite from './CompositionSite.jsx'
import CompositionApp from './CompositionApp.jsx'
import AideIASite from './AideIASite.jsx'
import AideIAApp from './AideIAApp.jsx'
import AttenteIASite from './AttenteIASite.jsx'
import AttenteIAApp from './AttenteIAApp.jsx'
import DevisSite from './DevisSite.jsx'
import DevisApp from './DevisApp.jsx'
import VerificationDemandee from './VerificationDemandee.jsx'
import { useDevisType } from './useDevisType.js'
import { useBureau } from '../bureau/useBureau.jsx'
import DevisBureau from '../bureau/DevisBureau.jsx'

// Pas d'IA branchée pour l'instant : après quelques secondes, on propose la liste de départ de la maquette.
function Attente({ kind, Ecran }) {
  const { proposer } = useAide(kind)
  useEffect(() => {
    const t = setTimeout(proposer, 2600)
    return () => clearTimeout(t)
  }, [])
  return <Ecran />
}

function VotreDevis() {
  const type = useDevisType()
  return type === 'application' ? <DevisApp /> : <DevisSite />
}

export default function DevisRoutes() {
  const bureau = useBureau()
  if (bureau) return <DevisBureau />
  return (
    <DevisProvider>
      <Routes>
        <Route index element={<EtapeType />} />
        <Route path="amelioration" element={<EtapeAmelioration />} />
        <Route path="amelioration/type" element={<EtapeTypeAmelioration />} />
        <Route path="site" element={<CompositionSite />} />
        <Route path="application" element={<CompositionApp />} />
        <Route path="aide/site" element={<AideIASite />} />
        <Route path="aide/application" element={<AideIAApp />} />
        <Route path="aide/site/attente" element={<Attente kind="site" Ecran={AttenteIASite} />} />
        <Route path="aide/application/attente" element={<Attente kind="application" Ecran={AttenteIAApp} />} />
        <Route path="votre-devis" element={<VotreDevis />} />
        <Route path="verification" element={<VerificationDemandee />} />
        <Route path="*" element={<Navigate to="/devis" replace />} />
      </Routes>
    </DevisProvider>
  )
}
