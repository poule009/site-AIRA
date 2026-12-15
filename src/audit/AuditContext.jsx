import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'

const ETAT_INITIAL = { lien: '', captures: [], tache: '', autre: '', appareil: '', detail: '', prenom: '', canal: 'whatsapp', numero: '', email: '' }
const Ctx = createContext(null)

export function AuditProvider({ children }) {
  const [etat, setEtat] = useState(ETAT_INITIAL)
  const maj = useCallback((champ, valeur) => setEtat((e) => ({ ...e, [champ]: valeur })), [])
  const ajouterCaptures = useCallback((fichiers) => setEtat((e) => ({ ...e, captures: [...e.captures, ...Array.from(fichiers || [])] })), [])
  const retirerCaptures = useCallback(() => setEtat((e) => ({ ...e, captures: [] })), [])
  const envoyer = useCallback(() => {
    const { captures, ...reste } = etat
    return envoyerDemande('audit', { ...reste, nombreCaptures: captures.length })
  }, [etat])
  const valeur = useMemo(() => ({ ...etat, maj, ajouterCaptures, retirerCaptures, envoyer }), [etat, maj, ajouterCaptures, retirerCaptures, envoyer])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export function useAudit() {
  return useContext(Ctx)
}
