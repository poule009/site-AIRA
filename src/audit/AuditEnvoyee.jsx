import { useNavigate } from 'react-router-dom'
import { useAudit } from './AuditContext.jsx'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import './AuditEnvoyee.css'

const COULEURS = ['#d81e5b', '#1c1220', '#f3a6c0', '#d81e5b']
// Positions autour de la coche, en évitant la zone du titre
const CONFETTIS = (() => {
  const points = []
  for (let i = 1; points.length < 34 && i < 400; i++) {
    const x = Math.round(((i * 0.618034) % 1) * 320 - 160)
    const y = Math.round(((i * 0.754877) % 1) * 345 - 112)
    const surLaCoche = Math.hypot(x, y) < 88
    const surLeTitre = y > 60 && y < 225 && Math.abs(x) < 148
    const tropPres = points.some((p) => Math.hypot(p.x - x, p.y - y) < 34)
    if (!surLaCoche && !surLeTitre && !tropPres) points.push({ x, y })
  }
  return points.map((p, i) => ({ '--c': COULEURS[i % 4], '--dx': `${p.x}px`, '--dy': `${p.y}px`, '--r': `${(i * 67) % 360 - 180}deg` }))
})()

// Même confirmation sur téléphone et sur ordinateur ; seule la mise en page change (voir AuditEnvoyee.css).
export function Confirmation({ prenom, canal, etapes, onSuivre, onSimulation, liens, bureau, children }) {
  const suite = etapes || [
    ['Nous confirmons que c’est faisable', `Sous 24 h ouvrées, ${canal === 'email' ? 'par e-mail' : 'sur WhatsApp'}, au même prix`],
    ['Vous décidez', 'Rien à payer avant d’avoir accepté'],
  ]
  return (
    <main className={'auditenvoyee__racine' + (bureau ? ' auditenvoyee__racine--bureau' : '')}>
      {children}
      <div className="auditenvoyee__contenu">
        <section className="auditenvoyee__fete">
          <div className="auditenvoyee__centre">
            <span className="auditenvoyee__confettis" aria-hidden="true">
              {CONFETTIS.map((s, i) => <i key={i} style={s} />)}
            </span>
            <svg className="auditenvoyee__coche" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>
          </div>
          <h2 className="auditenvoyee__titre">C’est envoyé{prenom ? <>,<br />{prenom}</> : null}&nbsp;!</h2>
          <svg className="auditenvoyee__vague" viewBox="0 0 180 15" aria-hidden="true"><path pathLength="1" d="M3 9q14.5-10 29 0t29 0t29 0t29 0t29 0t29 0" /></svg>
        </section>
        <div className="auditenvoyee__suite">
          <ol className="auditenvoyee__etapes">
            <li className="est-faite"><b>Demande envoyée</b><span>À l’instant</span></li>
            <li className="est-en-cours" aria-current="step"><b>{suite[0][0]}</b><span>{suite[0][1]}</span></li>
            <li><b>{suite[1][0]}</b><span>{suite[1][1]}</span></li>
          </ol>
          <Bouton className="auditenvoyee__bouton" onClick={onSuivre}>Suivre ma demande</Bouton>
          {onSimulation && <button className="auditenvoyee__simulation" type="button" onClick={onSimulation}>Simulation : réponse d’AIRA</button>}
          {liens && <div className="auditenvoyee__liens">{liens.map(([l, action]) => <button key={l} className="auditenvoyee__simulation" type="button" onClick={action}>{l}</button>)}</div>}
        </div>
      </div>
    </main>
  )
}

export default function AuditEnvoyee({ onMenu }) {
  const navigate = useNavigate()
  const d = useAudit()
  const suivre = () => navigate('/connexion', { state: { canal: d.canal, valeur: d.canal === 'whatsapp' ? d.numero : d.email } })
  return (
    <Confirmation prenom={(d.prenom || '').trim()} canal={d.canal} onSuivre={suivre} onSimulation={() => navigate('/audit/devis')}>
      <HeaderAudit onMenu={onMenu} />
    </Confirmation>
  )
}
