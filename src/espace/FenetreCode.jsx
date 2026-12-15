import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import './FenetreCode.css'

export default function FenetreCode({ onFermer, agir }) {
  const titre = "Confirmez avec votre code."
  const [chiffres, setChiffres] = useState('')
  const complet = chiffres.length === 6
  return (
    <div className="fenetrecode__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrecode__voile-1" />
        <div className="fenetrecode__fenetre-1">
          <div className="fenetrecode__poignee-1" />
          <h3 className="fenetrecode__confirmez-avec-votre-code-1">{"Confirmez avec votre code."}</h3>
          <p className="fenetrecode__envoye-sur-whatsapp-au-77-12-1">{"Envoyé sur WhatsApp au 77 123 45 67."}</p>
          <div className="fenetrecode__code-1">
            <div className="fenetrecode__case-1-1">{chiffres[0] ?? ""}<input className="saisie-code" aria-label="Code à 6 chiffres" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={chiffres} onChange={(e) => setChiffres(e.target.value.replace(/\D/g, "").slice(0, 6))} /></div>
            <div className="fenetrecode__case-2-1">{chiffres[1] ?? ""}</div>
            <div className="fenetrecode__case-3-1">{chiffres[2] ?? ""}</div>
            <div className="fenetrecode__case-4-1">{chiffres[3] ?? ""}</div>
            <div className="fenetrecode__case-5-1">{chiffres[4] ?? ""}</div>
            <div className="fenetrecode__case-6-1">{chiffres[5] ?? ""}</div>
          </div>
          <Bouton className="fenetrecode__bouton-1" inactif={!complet} onClick={() => agir("Confirmer")}>Confirmer</Bouton>
          <Bouton className="fenetrecode__bouton-2" contour onClick={() => agir("Renvoyer le code")}>Renvoyer le code</Bouton>
        </div>
    </div>
  )
}
