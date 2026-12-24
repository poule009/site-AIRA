import { Link } from 'react-router-dom'
import './APrevoir.css'

// Pages du prototype Figma qui ne font pas partie du site vitrine
// (devis, audit, WhatsApp, Mon espace) : à construire à l'étape suivante.
export default function APrevoir() {
  return (
    <main className="a-prevoir">
      <p>Cette page n’existe pas.</p>
      <Link className="a-prevoir__retour" to="/">Retour à l’accueil</Link>
    </main>
  )
}
