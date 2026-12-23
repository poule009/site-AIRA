import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { envoyerDemande } from '../../devis/envoi.js'
import { retrouver } from '../../devis/pieces.js'
import { Confirmation } from '../../audit/AuditEnvoyee.jsx'
import { lire } from '../../stockage.js'

export default function BureauAuditAuditEnvoyee() {
  const navigate = useNavigate()
  const prenom = String(lire('champ.audit.prenom', '') || '').trim()
  const email = String(lire('champ.audit.email', '') || '').trim()
  const tel = String(lire('champ.audit.tel', '') || '').trim()
  const canal = email && !tel ? 'email' : 'whatsapp'
  // la version ordinateur n'enregistrait pas la demande : Mon espace la perdait
  useEffect(() => {
    if (!prenom || !(tel || email)) return
    const demande = { prenom, canal, numero: tel, email, appareil: lire('audit.appareil-choisi', ''), tache: (lire('audit.taches', []) || [])[0] || '', lien: lire('champ.audit.lien', '') }
    const derniere = (lire('demandes', []) || []).filter((d) => d.type === 'audit').pop()
    if (derniere && Object.keys(demande).every((k) => derniere[k] === demande[k])) return
    envoyerDemande('audit', demande, [{ genre: 'capture', blob: retrouver('audit', lire('audit.capture', '')) }])
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Confirmation
      bureau
      prenom={prenom}
      canal={canal}
      onSuivre={() => navigate('/connexion', { state: { canal, valeur: canal === 'email' ? email : tel } })}
      onSimulation={() => navigate('/audit/devis')}
    />
  )
}
