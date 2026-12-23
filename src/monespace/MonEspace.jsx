// « Mon espace » : réservé à la personne connectée. Les écrans sont dans Client.jsx.
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useBureau } from '../bureau/useBureau.jsx'
import { lire } from '../stockage.js'
import { synchroniser } from '../devis/compte.js'
import { retourDePaiement } from '../devis/paiement.js'
import Client from './Client.jsx'

// Mon espace n'a pas encore de version sombre : il reste clair, puis le thème choisi par la personne revient en le quittant.
function useClair() {
  useEffect(() => {
    const racine = document.documentElement
    const avant = racine.getAttribute('data-theme')
    racine.setAttribute('data-theme', 'light')
    return () => { if (avant) racine.setAttribute('data-theme', avant) }
  }, [])
}

export default function MonEspace() {
  useClair()
  const bureau = useBureau()
  // au retour d'une page de paiement, on vérifie le versement avant d'afficher
  const [pret, setPret] = useState(() => !lire('compte', null))
  useEffect(() => { if (!pret) synchroniser().then(retourDePaiement).finally(() => setPret(true)) }, [pret])
  if (!lire('session', false) || !lire('compte', null)) return <Navigate to="/connexion" replace />
  if (!pret) return <div style={{ minHeight: '100vh' }} />
  return <Client bureau={bureau} />
}
