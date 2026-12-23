import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'
import { TAILLE_MAX, TROP_LOURD } from '../devis/pieces.js'
import { ecrire, lire } from '../stockage.js'

const ETAT_INITIAL = { lien: '', captures: [], tache: '', autre: '', appareil: '', detail: '', prenom: '', canal: 'whatsapp', numero: '', email: '' }
const Ctx = createContext(null)

export function AuditProvider({ children }) {
  const [etat, setEtat] = useState(() => ({ ...ETAT_INITIAL, ...(lire('audit.brouillon', {}) || {}), captures: [] }))
  useEffect(() => { const { captures, ...reste } = etat; ecrire('audit.brouillon', reste) }, [etat])
  const maj = useCallback((champ, valeur) => setEtat((e) => ({ ...e, [champ]: valeur })), [])
  const ajouterCaptures = useCallback((fichiers) => {
    const tous = Array.from(fichiers || [])
    const legers = tous.filter((f) => f.size <= TAILLE_MAX)
    if (legers.length < tous.length) window.alert(TROP_LOURD)
    setEtat((e) => ({ ...e, captures: [...e.captures, ...legers] }))
  }, [])
  const retirerCaptures = useCallback(() => setEtat((e) => ({ ...e, captures: [] })), [])
  const envoyer = useCallback(() => {
    const { captures, ...reste } = { ...etat, canal: 'email' }
    ecrire('audit.brouillon', {})
    return envoyerDemande('audit', { ...reste, nombreCaptures: captures.length }, captures.map((blob) => ({ genre: 'capture', blob })))
  }, [etat])
  const valeur = useMemo(() => ({ ...etat, canal: 'email', maj, ajouterCaptures, retirerCaptures, envoyer }), [etat, maj, ajouterCaptures, retirerCaptures, envoyer])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export function useAudit() {
  return useContext(Ctx)
}
