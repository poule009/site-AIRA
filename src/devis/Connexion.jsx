import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Bouton from './Bouton.jsx'
import FeuillePlusAcces from './FeuillePlusAcces.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './Connexion.css'
import { retourSur } from '../retour.js'

export default function Connexion() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [canal, setCanal] = useState(state?.canal === 'email' ? 'email' : 'whatsapp')
  const [valeur, setValeur] = useState(state?.valeur ?? '')
  const [popup, setPopup] = useState(false)
  const titre = 'Plus accès à ce code ?'
  const choisirCanal = (c) => { if (c !== canal) { setCanal(c); setValeur(state?.canal === c ? state.valeur : '') } }
  const pret = canal === 'whatsapp' ? valeur.replace(/\D/g, '').length >= 9 : /^\S+@\S+\.\S+$/.test(valeur)
  const retour = () => retourSur(navigate)
  // Pas de service d'envoi branché : on passe à l'écran du code.
  const recevoir = () => pret && navigate('/connexion/code', { state: { canal, valeur: valeur.trim() } })
  return (
    <main className="connexion__racine">
      <div className="connexion__barre-du-haut-1">
        <button className="connexion__retour-1" type="button" onClick={retour}>
          <img className="connexion__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="connexion__retour-2">{"Retour"}</p>
        </button>
      </div>
      <div className="connexion__contenu-1">
        <h2 className="connexion__mon-espace-1">{"Mon espace."}</h2>
        <p className="connexion__connectez-vous-sans-mot-de-p-1">{"Connectez-vous sans mot de passe."}</p>
        <p className="connexion__recevoir-le-code-par-1">{"RECEVOIR LE CODE PAR"}</p>
        {canal === 'whatsapp' ? (
            <div className="connexion__framewa-1">
              <button className="connexion__pastwa-1" type="button" role="radio" aria-checked={canal === "whatsapp"} onClick={() => choisirCanal("whatsapp")}>
                <p className="connexion__libelle-1">{"WhatsApp"}</p>
              </button>
              <button className="connexion__pastem-1" type="button" role="radio" aria-checked={canal === "email"} onClick={() => choisirCanal("email")}>
                <p className="connexion__libelle-2">{"E-mail"}</p>
              </button>
            </div>
      ) : (
            <div className="connexion__frameem-1">
              <button className="connexion__pastwa-2" type="button" role="radio" aria-checked={canal === "whatsapp"} onClick={() => choisirCanal("whatsapp")}>
                <p className="connexion__libelle-3">{"WhatsApp"}</p>
              </button>
              <button className="connexion__pastem-2" type="button" role="radio" aria-checked={canal === "email"} onClick={() => choisirCanal("email")}>
                <p className="connexion__libelle-4">{"E-mail"}</p>
              </button>
            </div>
      )}
        <p className="connexion__numero-whatsapp-1">{canal === "whatsapp" ? "Numéro WhatsApp" : "Adresse e-mail"}</p>
        <div className="connexion__champ-1">
          <input className="connexion__77-123-45-67-1" aria-label={canal === "whatsapp" ? "Numéro WhatsApp" : "Adresse e-mail"} name="joindre" type={canal === "whatsapp" ? "tel" : "email"} inputMode={canal === "whatsapp" ? "tel" : "email"} autoComplete={canal === "whatsapp" ? "tel" : "email"} value={valeur} placeholder={canal === "whatsapp" ? "77 123 45 67" : "awa@agence-exemple.sn"} onChange={(e) => setValeur(e.target.value)} />
        </div>
        <Bouton className="connexion__bouton-1" inactif={!pret} onClick={recevoir}>Recevoir le code</Bouton>
        <button className="connexion__je-n-ai-plus-acces-a-ce-code-1" type="button" onClick={() => setPopup(true)}>{"Je n’ai plus accès à ce code"}</button>
      </div>
      {popup && <FeuillePlusAcces onFermer={() => setPopup(false)} />}
    </main>
  )
}
