import { Link } from 'react-router-dom'
import './PdfAudit.css'

export default function BureauEspPdfAudit() {
  return (
    <div className="bureauesppdfaudit__racine">
        <p className="bureauesppdfaudit__titre-1">{"Téléchargement simulé"}</p>
        <p className="bureauesppdfaudit__information-1">{"Le prototype confirme l’action, mais ne télécharge pas de PDF réel."}</p>
        <div className="bureauesppdfaudit__exemple-de-fichier-1">
          <p className="bureauesppdfaudit__nom-du-fichier-1">{"Devis de l’audit"}</p>
        </div>
        <Link className="bureauesppdfaudit__fermer-1" to="/mon-espace/documents">
          <span className="bureauesppdfaudit__label-1">{"Fermer"}</span>
        </Link>
    </div>
  )
}
