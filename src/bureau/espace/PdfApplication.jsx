import { Link } from 'react-router-dom'
import './PdfApplication.css'

export default function BureauEspPdfApplication() {
  return (
    <div className="bureauesppdfapplication__racine">
        <p className="bureauesppdfapplication__titre-1">{"Téléchargement simulé"}</p>
        <p className="bureauesppdfapplication__information-1">{"Le prototype confirme l’action, mais ne télécharge pas de PDF réel."}</p>
        <div className="bureauesppdfapplication__exemple-de-fichier-1">
          <p className="bureauesppdfapplication__nom-du-fichier-1">{"Devis des maquettes d’application"}</p>
        </div>
        <Link className="bureauesppdfapplication__fermer-1" to="/mon-espace/documents">
          <span className="bureauesppdfapplication__label-1">{"Fermer"}</span>
        </Link>
    </div>
  )
}
