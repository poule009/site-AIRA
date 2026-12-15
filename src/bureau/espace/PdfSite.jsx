import { Link } from 'react-router-dom'
import './PdfSite.css'

export default function BureauEspPdfSite() {
  return (
    <div className="bureauesppdfsite__racine">
        <p className="bureauesppdfsite__titre-1">{"Téléchargement simulé"}</p>
        <p className="bureauesppdfsite__information-1">{"Le prototype confirme l’action, mais ne télécharge pas de PDF réel."}</p>
        <div className="bureauesppdfsite__exemple-de-fichier-1">
          <p className="bureauesppdfsite__nom-du-fichier-1">{"Devis des maquettes de site"}</p>
        </div>
        <Link className="bureauesppdfsite__fermer-1" to="/mon-espace/documents">
          <span className="bureauesppdfsite__label-1">{"Fermer"}</span>
        </Link>
    </div>
  )
}
