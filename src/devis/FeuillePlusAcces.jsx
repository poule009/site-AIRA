import Bouton from './Bouton.jsx'
import { WHATSAPP_NUMERO, ouvrirWhatsApp } from './whatsapp.js'
import './FeuillePlusAcces.css'

export default function FeuillePlusAcces({ onFermer }) {
  const titre = 'Plus accès à cet e-mail ?'
  const ecrire = () => ouvrirWhatsApp('Bonjour, je n’ai plus accès à l’e-mail de mon espace AIRA.')
  return (
    <div className="feuilleplusacces__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="feuilleplusacces__voile-1" />
        <div className="feuilleplusacces__fenetre-1">
          <div className="feuilleplusacces__poignee-1" />
          <h3 className="feuilleplusacces__plus-acces-a-ce-code-1">{"Plus accès à cet e-mail ?"}</h3>
          <p className="feuilleplusacces__ecrivez-au-designer-sur-what-1">{"Écrivez au designer sur WhatsApp. Il vous aide à vous reconnecter."}</p>
          <Bouton className="feuilleplusacces__bouton-1" inactif={!WHATSAPP_NUMERO} onClick={ecrire}>Écrire sur WhatsApp</Bouton>
          <Bouton className="feuilleplusacces__bouton-2" contour onClick={onFermer}>Fermer</Bouton>
        </div>
    </div>
  )
}
