import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import svg47209bda from '../assets/svg/coche-de-succes-47209bda.svg'
import './MaquettesValidees.css'
import { retourSur } from '../retour.js'

export default function MaquettesValidees() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="maquettesvalidees__racine">
      <div className="maquettesvalidees__barre-du-haut-1">
        <p className="maquettesvalidees__retour-1">{"Mon projet"}</p>
      </div>
      <div className="maquettesvalidees__contenu-1">
        <img className="maquettesvalidees__coche-de-succes-1" src={svg47209bda} alt="" aria-hidden="true" />
        <div className="maquettesvalidees__espace-1" aria-hidden="true" />
        <h2 className="maquettesvalidees__maquettes-validees-1">{"Maquettes validées."}</h2>
        <div className="maquettesvalidees__espace-2" aria-hidden="true" />
        <p className="maquettesvalidees__vous-gardez-le-prototype-dan-1">{"Vous gardez le prototype dans Mon espace."}</p>
        <div className="maquettesvalidees__espace-flexible-1" />
        <div className="maquettesvalidees__espace-3" aria-hidden="true" />
        <Bouton className="maquettesvalidees__bouton-1" onClick={() => navigate('/mon-espace')}>{"Retour à mon projet"}</Bouton>
        <div className="maquettesvalidees__espace-4" aria-hidden="true" />
        <div className="maquettesvalidees__besoin-d-aide-1">
          <p className="maquettesvalidees__besoin-d-aide-2">{"Besoin d’aide ?"}</p>
        </div>
      </div>
    </main>
  )
}
