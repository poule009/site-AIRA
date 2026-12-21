import { useNavigate } from 'react-router-dom'
import Bouton from './Bouton.jsx'
import svg3a348ee7 from '../assets/svg/icone-3a348ee7.svg'
import svg3b004737 from '../assets/svg/coche-de-succes-3b004737.svg'
import svg68091d64 from '../assets/svg/icone-68091d64.svg'
import svg7dd9a32e from '../assets/svg/icone-7dd9a32e.svg'
import './VerificationDemandee.css'
import { retourSur } from '../retour.js'

export default function VerificationDemandee() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const aide = () => navigate('/aide')
  return (
    <main className="verificationdemandee__racine">
      <div className="verificationdemandee__barre-du-haut-1">
        <p className="verificationdemandee__retour-1">{"Mon projet"}</p>
      </div>
      <div className="verificationdemandee__contenu-1">
        <img className="verificationdemandee__coche-de-succes-1" src={svg3b004737} alt="" aria-hidden="true" />
        <div className="verificationdemandee__espace-1" aria-hidden="true" />
        <h2 className="verificationdemandee__demande-envoyee-1">{"Demande envoyée."}</h2>
        <div className="verificationdemandee__espace-2" aria-hidden="true" />
        <p className="verificationdemandee__la-reponse-arrivera-sur-what-1">{"La réponse arrivera sur WhatsApp."}</p>
        <div className="verificationdemandee__espace-3" aria-hidden="true" />
        <div className="verificationdemandee__et-maintenant-1">
          <p className="verificationdemandee__et-maintenant-2">{"Et maintenant ?"}</p>
          <div className="verificationdemandee__etape-de-suivi-1">
            <img className="verificationdemandee__icone-1" src={svg3a348ee7} alt="" aria-hidden="true" />
            <p className="verificationdemandee__etape-1">{"Demande envoyée"}</p>
          </div>
          <div className="verificationdemandee__etape-de-suivi-2">
            <img className="verificationdemandee__icone-2" src={svg7dd9a32e} alt="" aria-hidden="true" />
            <p className="verificationdemandee__etape-2">{"Réponse sur WhatsApp"}</p>
          </div>
          <div className="verificationdemandee__etape-de-suivi-3">
            <img className="verificationdemandee__icone-3" src={svg68091d64} alt="" aria-hidden="true" />
            <p className="verificationdemandee__etape-3">{"Votre accord avant tout démarrage"}</p>
          </div>
        </div>
        <div className="verificationdemandee__espace-flexible-1" />
        <div className="verificationdemandee__espace-4" aria-hidden="true" />
        <Bouton className="verificationdemandee__bouton-1" onClick={retour}>Revenir à mon devis</Bouton>
        <div className="verificationdemandee__espace-5" aria-hidden="true" />
        <button className="verificationdemandee__besoin-d-aide-1" type="button" onClick={aide}>
          <p className="verificationdemandee__besoin-d-aide-2">{"Besoin d’aide ?"}</p>
        </button>
      </div>
    </main>
  )
}
