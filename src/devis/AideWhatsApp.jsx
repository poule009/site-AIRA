import Icone from '../components/Icone.jsx'
import { useNavigate } from 'react-router-dom'
import Bouton from './Bouton.jsx'
import { WHATSAPP_NUMERO, ouvrirWhatsApp } from './whatsapp.js'
import './AideWhatsApp.css'
import { retourSur } from '../retour.js'

export default function AideWhatsApp() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const ouvrir = () => ouvrirWhatsApp('Bonjour, j’ai besoin d’aide.')
  return (
    <main className="aidewhatsapp__racine">
      <div className="aidewhatsapp__barre-du-haut-1">
        <Icone />
      </div>
      <div className="aidewhatsapp__contenu-1">
        <h1 className="aidewhatsapp__besoin-d-aide-1">{"Besoin d’aide ?"}</h1>
        <div className="aidewhatsapp__espace-1" aria-hidden="true" />
        <p className="aidewhatsapp__ecrivez-nous-sur-whatsapp-1">{"Écrivez-nous sur WhatsApp."}</p>
        <div className="aidewhatsapp__espace-flexible-1" />
        <div className="aidewhatsapp__espace-2" aria-hidden="true" />
        <Bouton className="aidewhatsapp__bouton-1" inactif={!WHATSAPP_NUMERO} onClick={ouvrir}>Ouvrir WhatsApp</Bouton>
        <div className="aidewhatsapp__espace-3" aria-hidden="true" />
        <button className="aidewhatsapp__retour-2" type="button" onClick={retour}>
          <p className="aidewhatsapp__retour-3">{"Retour"}</p>
        </button>
      </div>
    </main>
  )
}
