import { ecrire, lire } from '../stockage.js'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const LIBELLES = { 'approuvé': 'approuvé', 'reporté': 'reporté', 'à discuter': 'à discuter', 'non appliqué': 'non appliqué' }
const Ctx = createContext(null)

// Les décisions prises sur les deux points du rapport.
export function ProjetProvider({ children }) {
  const [decisions, setDecisions] = useState(() => lire('decisions', { 1: 'approuvé', 2: 'reporté' }))
  const decider = useCallback((point, valeur) => setDecisions((d) => { const n = { ...d, [point]: valeur }; ecrire('decisions', n); return n }), [])
  const libelle = useCallback((point) => LIBELLES[decisions[point]] ?? decisions[point], [decisions])
  const valeur = useMemo(() => ({ decisions, decider, libelle }), [decisions, decider, libelle])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export function useProjet() {
  return useContext(Ctx)
}
