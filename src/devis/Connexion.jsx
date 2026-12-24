import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Bouton from './Bouton.jsx'
import FeuillePlusAcces from './FeuillePlusAcces.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './Connexion.css'
import { retourSur } from '../retour.js'
import { demanderCode } from './compte.js'

export default function Connexion() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [valeur, setValeur] = useState(state?.canal === 'email' ? state.valeur ?? '' : '')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [popup, setPopup] = useState(false)
  const titre = 'Plus accès à cet e-mail ?'
  const pret = !envoi && /^\S+@\S+\.\S+$/.test(valeur.trim())
  const retour = () => retourSur(navigate)
  const recevoir = async () => {
    if (!pret) return
    setEnvoi(true)
    const probleme = await demanderCode(valeur)
    setEnvoi(false)
    if (probleme) return setErreur(probleme)
    navigate('/connexion/code', { state: { canal: 'email', valeur: valeur.trim() } })
  }
  return (
    <main className="connexion__racine">
      <div className="connexion__barre-du-haut-1">
        <button className="connexion__retour-1" type="button" onClick={retour}>
          <img className="connexion__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="connexion__retour-2">{"Retour"}</p>
        </button>
      </div>
      <div className="connexion__contenu-1">
        <h1 className="connexion__mon-espace-1">{"Mon espace."}</h1>
        <p className="connexion__connectez-vous-sans-mot-de-p-1">{"Connectez-vous sans mot de passe."}</p>
        <p className="connexion__numero-whatsapp-1">{"Adresse e-mail"}</p>
        <div className="connexion__champ-1">
          <input className="connexion__77-123-45-67-1" aria-label="Adresse e-mail" name="joindre" type="email" inputMode="email" autoComplete="email" value={valeur} placeholder="awa@agence-exemple.sn" onChange={(e) => { setValeur(e.target.value); setErreur('') }} onKeyDown={(e) => e.key === 'Enter' && recevoir()} />
        </div>
        {erreur && <p className="connexion__erreur" role="alert">{erreur}</p>}
        <Bouton className="connexion__bouton-1" inactif={!pret} onClick={recevoir}>Recevoir le code</Bouton>
        <button className="connexion__je-n-ai-plus-acces-a-ce-code-1" type="button" onClick={() => setPopup(true)}>{"Je n’ai plus accès à cet e-mail"}</button>
      </div>
      {popup && <FeuillePlusAcces onFermer={() => setPopup(false)} />}
    </main>
  )
}
