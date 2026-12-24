import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { envoyer } from '../../devis/envoyer.js'
import { retrouver } from '../../devis/pieces.js'
import { Confirmation } from '../../audit/AuditEnvoyee.jsx'
import { lire } from '../../stockage.js'

export default function BureauAuditAuditEnvoyee() {
  const navigate = useNavigate()
  const prenom = String(lire('champ.audit.prenom', '') || '').trim()
  const email = String(lire('champ.audit.email', '') || '').trim()
  const tel = String(lire('champ.audit.tel', '') || '').trim()
  const canal = 'email'
  // La confirmation ne s'affiche qu'une fois la demande partie.
  const [partie, setPartie] = useState(false)
  const lancee = useRef(false)
  useEffect(() => {
    if (lancee.current) return
    lancee.current = true
    if (!prenom || !email) { setPartie(true); return }
    const demande = { prenom, canal, numero: tel, email, appareil: lire('audit.appareil-choisi', ''), tache: (lire('audit.taches', []) || [])[0] || '', lien: lire('champ.audit.lien', '') }
    const derniere = (lire('demandes', []) || []).filter((d) => d.type === 'audit').pop()
    if (derniere && Object.keys(demande).every((k) => derniere[k] === demande[k])) { setPartie(true); return }
    envoyer('audit', demande, [{ genre: 'capture', blob: retrouver('audit', lire('audit.capture', '')) }]).then((ok) => {
      if (ok) setPartie(true)
      else if (ok === false) navigate(-1) // retour au formulaire, les réponses y sont encore
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  if (!partie) return null
  return (
    <Confirmation
      bureau
      prenom={prenom}
      canal={canal}
      onSuivre={() => navigate('/connexion', { state: { canal, valeur: canal === 'email' ? email : tel } })}
    />
  )
}
