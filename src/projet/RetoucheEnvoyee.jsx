import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import svg9d65cc99 from '../assets/svg/coche-de-succes-9d65cc99.svg'
import './RetoucheEnvoyee.css'
import { retourSur } from '../retour.js'

export default function RetoucheEnvoyee() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="retoucheenvoyee__racine">
      <div className="retoucheenvoyee__barre-du-haut-1">
        <p className="retoucheenvoyee__retour-1">{"Mon projet"}</p>
      </div>
      <div className="retoucheenvoyee__contenu-1">
        <img className="retoucheenvoyee__coche-de-succes-1" src={svg9d65cc99} alt="" aria-hidden="true" />
        <div className="retoucheenvoyee__espace-1" aria-hidden="true" />
        <h2 className="retoucheenvoyee__retouche-envoyee-1">{"Retouche envoyée."}</h2>
        <div className="retoucheenvoyee__espace-2" aria-hidden="true" />
        <p className="retoucheenvoyee__elle-est-liee-a-l-ecran-accu-1">{"Elle est liée à l’écran Accueil."}</p>
        <div className="retoucheenvoyee__espace-flexible-1" />
        <div className="retoucheenvoyee__espace-3" aria-hidden="true" />
        <Bouton className="retoucheenvoyee__bouton-1" onClick={() => navigate('/projet/prototype/ecrans')}>{"Retour au prototype"}</Bouton>
        <div className="retoucheenvoyee__espace-4" aria-hidden="true" />
        <div className="retoucheenvoyee__besoin-d-aide-1">
          <p className="retoucheenvoyee__besoin-d-aide-2">{"Besoin d’aide ?"}</p>
        </div>
      </div>
    </main>
  )
}
