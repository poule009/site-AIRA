import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ecrire, lire } from '../stockage.js'
import { ETAT_INITIAL, estimer } from './estimation.js'
import { retrouver } from '../devis/pieces.js'

const Ctx = createContext(null)
const CLE = 'tunnel'
// Gardés tant que le site reste ouvert, pour ne pas les perdre en passant par le menu.
let VOCAUX = []

export function TunnelProvider({ children }) {
  const [etat, setEtat] = useState(() => ({ ...ETAT_INITIAL, ...(lire(CLE, {}) || {}), contact: { ...ETAT_INITIAL.contact, ...((lire(CLE, {}) || {}).contact || {}) } }))
  useEffect(() => { ecrire(CLE, etat) }, [etat])
  // Après un rechargement le fichier n'est plus là : on ne l'affiche pas comme joint.
  useEffect(() => { setEtat((e) => (e.fichier && !retrouver('tunnel', e.fichier) ? { ...e, fichier: '' } : e)) }, [])
  // Une offre choisie sur la page Offres arrive déjà cochée.
  const voulue = useLocation().state?.prestation
  useEffect(() => { if (voulue) setEtat((e) => ({ ...e, prestation: voulue })) }, [voulue])
  // Les vocaux restent en mémoire : ils sont trop lourds pour le stockage du navigateur.
  const [vocaux, setVocaux] = useState(() => VOCAUX)
  useEffect(() => { VOCAUX = vocaux }, [vocaux])
  const ajouterVocal = useCallback((v) => setVocaux((l) => [...l, v]), [])
  const retirerVocal = useCallback((url) => { URL.revokeObjectURL(url); setVocaux((l) => l.filter((v) => v.url !== url)) }, [])
  const maj = useCallback((patch) => setEtat((e) => ({ ...e, ...(typeof patch === 'function' ? patch(e) : patch) })), [])
  const majContact = useCallback((champ, v) => setEtat((e) => ({ ...e, contact: { ...e.contact, [champ]: v } })), [])
  const remettre = useCallback(() => { setEtat({ ...ETAT_INITIAL, contact: { ...ETAT_INITIAL.contact } }); setVocaux([]) }, [])
  const valeur = useMemo(() => ({ etat, maj, majContact, remettre, vocaux, ajouterVocal, retirerVocal }), [etat, maj, majContact, remettre, vocaux, ajouterVocal, retirerVocal])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export const useTunnel = () => useContext(Ctx)

// Les 4 étapes ; le mobile découpe l'étape 1 en deux écrans et l'étape 3 en deux écrans.
export const ETAPES = [
  { n: 1, chemin: '/devis', titre: 'Nature du projet' },
  { n: 2, chemin: '/devis/delai', titre: 'Délai et options' },
  { n: 3, chemin: '/devis/besoin', titre: 'Votre besoin' },
  { n: 4, chemin: '/devis/estimation', titre: 'Récapitulatif' },
]

// L’e-mail est obligatoire : c’est avec lui que le client se connecte. WhatsApp reste facultatif.
export const contactValide = (c) => c.prenom.trim().length > 0 && /^\S+@\S+\.\S+$/.test(c.email.trim())

export const aCreer = (e) => [e.creerLogo && 'logo', e.creerCharte && 'charte', e.creerDS && e.prestation !== 'design-system' && 'design system'].filter(Boolean).join(', ')

export const avecTests = (e) => Boolean(e.tests) && e.prestation !== 'design-system' && e.prestation !== 'audit'

export function resumeTexte(e) {
  const r = estimer(e, 4)
  return [r.prestation.nom, `${r.volume.libelle} écrans`, r.complexite.nom.toLowerCase(), avecTests(e) && 'avec tests'].filter(Boolean).join(' · ')
}
