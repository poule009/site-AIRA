import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { ouvrirWhatsApp } from '../devis/whatsapp.js'
import svga213b931 from '../assets/svg/icone-a213b931.svg'
import svgd35fe862 from '../assets/svg/icone-d35fe862.svg'
import svgf215dc46 from '../assets/svg/icone-f215dc46.svg'
import svgf68e1b56 from '../assets/svg/coche-de-succes-f68e1b56.svg'
import './DecisionsEnvoyees.css'
import { retourSur } from '../retour.js'

export default function DecisionsEnvoyees() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="decisionsenvoyees__racine">
      <div className="decisionsenvoyees__barre-du-haut-1">
        <p className="decisionsenvoyees__retour-1">{"Mon projet"}</p>
      </div>
      <div className="decisionsenvoyees__contenu-1">
        <img className="decisionsenvoyees__coche-de-succes-1" src={svgf68e1b56} alt="" aria-hidden="true" />
        <div className="decisionsenvoyees__espace-1" aria-hidden="true" />
        <h2 className="decisionsenvoyees__decisions-envoyees-1">{"Décisions envoyées."}</h2>
        <div className="decisionsenvoyees__espace-2" aria-hidden="true" />
        <p className="decisionsenvoyees__la-correction-peut-commencer-1">{"La correction peut commencer."}</p>
        <div className="decisionsenvoyees__espace-3" aria-hidden="true" />
        <div className="decisionsenvoyees__et-maintenant-1">
          <p className="decisionsenvoyees__et-maintenant-2">{"Et maintenant ?"}</p>
          <div className="decisionsenvoyees__etape-de-suivi-1">
            <img className="decisionsenvoyees__icone-1" src={svgf215dc46} alt="" aria-hidden="true" />
            <p className="decisionsenvoyees__etape-1">{"Décisions envoyées"}</p>
          </div>
          <div className="decisionsenvoyees__etape-de-suivi-2">
            <img className="decisionsenvoyees__icone-2" src={svga213b931} alt="" aria-hidden="true" />
            <p className="decisionsenvoyees__etape-2">{"Correction"}</p>
          </div>
          <div className="decisionsenvoyees__etape-de-suivi-3">
            <img className="decisionsenvoyees__icone-3" src={svgd35fe862} alt="" aria-hidden="true" />
            <p className="decisionsenvoyees__etape-3">{"Votre bilan"}</p>
          </div>
        </div>
        <div className="decisionsenvoyees__espace-flexible-1" />
        <div className="decisionsenvoyees__espace-4" aria-hidden="true" />
        <Bouton className="decisionsenvoyees__bouton-1" onClick={() => navigate('/projet/bilan')}>{"Voir un exemple de bilan"}</Bouton>
        <div className="decisionsenvoyees__espace-5" aria-hidden="true" />
        <button className="decisionsenvoyees__besoin-d-aide-1" type="button" onClick={() => ouvrirWhatsApp("Bonjour, j’ai besoin d’aide sur mes décisions.")}>
          <p className="decisionsenvoyees__besoin-d-aide-2">{"Besoin d’aide ?"}</p>
        </button>
      </div>
    </main>
  )
}
