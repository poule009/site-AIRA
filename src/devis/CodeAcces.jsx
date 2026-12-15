import { ecrire } from '../stockage.js'
import { useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Bouton from './Bouton.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './CodeAcces.css'

export default function CodeAcces() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const saisie = useRef(null)
  const [chiffres, setChiffres] = useState('')
  const [renvoye, setRenvoye] = useState(false)
  if (!state?.valeur) return <Navigate to="/connexion" replace />
  const { canal, valeur } = state
  const retour = () => navigate(-1)
  const renvoyer = () => setRenvoye(true)
  // Pas de vérification du code : il faut un service d'envoi et de contrôle. Pour l'instant, l'espace client n'est pas construit.
  const entrer = () => { if (chiffres.length !== 6) return; ecrire('session', true); navigate('/mon-espace') }
  return (
    <main className="codeacces__racine">
    <input ref={saisie} className="codeacces__saisie" aria-label="Votre code à 6 chiffres" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={chiffres} onChange={(e) => setChiffres(e.target.value.replace(/\D/g, '').slice(0, 6))} onKeyDown={(e) => e.key === 'Enter' && entrer()} autoFocus />
      <div className="codeacces__barre-du-haut-1">
        <button className="codeacces__retour-1" type="button" onClick={retour}>
          <img className="codeacces__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="codeacces__retour-2">{"Retour"}</p>
        </button>
      </div>
      <div className="codeacces__contenu-1">
        <h2 className="codeacces__votre-code-1">{"Votre code."}</h2>
        <p className="codeacces__envoye-sur-whatsapp-au-77-12-1">{canal === "email" ? `Envoyé par e-mail à ${valeur}.` : `Envoyé sur WhatsApp au ${valeur}.`}</p>
        <div className="codeacces__code-1">
          <button className="codeacces__case-1-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t1-1">{chiffres[0] || "•"}</h3>
          </button>
          <button className="codeacces__case-2-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t2-1">{chiffres[1] || "•"}</h3>
          </button>
          <button className="codeacces__case-3-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t3-1">{chiffres[2] || "•"}</h3>
          </button>
          <button className="codeacces__case-4-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t4-1">{chiffres[3] || "•"}</h3>
          </button>
          <button className="codeacces__case-5-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t5-1">{chiffres[4] || "•"}</h3>
          </button>
          <button className="codeacces__case-6-1" type="button" tabIndex={-1} aria-label="Saisir le code" onClick={() => saisie.current?.focus()}>
            <h3 className="codeacces__t6-1">{chiffres[5] || "•"}</h3>
          </button>
        </div>
        <Bouton className="codeacces__bouton-1" inactif={chiffres.length < 6} onClick={entrer}>Entrer</Bouton>
        {renvoye ? (
          <p className="codeacces__renvoye" role="status">Nouveau code envoyé.</p>
        ) : (
          <Bouton className="codeacces__bouton-2" contour onClick={renvoyer}>Renvoyer le code</Bouton>
        )}
      </div>
    </main>
  )
}
