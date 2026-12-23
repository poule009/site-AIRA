import Icone from '../components/Icone.jsx'
import { PRIX_AUDIT, fcfa } from './estimation.js'

export default function PasDeSouci() {
  return (
    <div className="tn-souci" role="status">
      <span className="tn-souci__icone"><Icone taille={52} /></span>
      <div>
        <p className="tn-souci__titre">Pas de souci, on cherche avec vous.</p>
        <p className="tn-souci__detail">L’audit UX vous montre quoi changer.<br /><strong>{fcfa(PRIX_AUDIT)}{'\u00a0'}FCFA</strong></p>
      </div>
    </div>
  )
}
