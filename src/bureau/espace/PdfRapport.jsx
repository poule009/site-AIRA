import { Link } from 'react-router-dom'
import './PdfRapport.css'

export default function BureauEspPdfRapport() {
  return (
    <div className="bureauesppdfrapport__racine">
        <p className="bureauesppdfrapport__titre-1">{"Téléchargement simulé"}</p>
        <p className="bureauesppdfrapport__information-1">{"Le prototype confirme l’action, mais ne télécharge pas de PDF réel."}</p>
        <div className="bureauesppdfrapport__exemple-de-fichier-1">
          <p className="bureauesppdfrapport__nom-du-fichier-1">{"Rapport d’audit"}</p>
        </div>
        <Link className="bureauesppdfrapport__fermer-1" to="/mon-espace/documents">
          <span className="bureauesppdfrapport__label-1">{"Fermer"}</span>
        </Link>
    </div>
  )
}
