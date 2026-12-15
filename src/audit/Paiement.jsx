import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import './Paiement.css'

export default function Paiement({ onRecu, libelleTest = "Test : acompte reçu" }) {
  const [moyen, setMoyen] = useState('')
  const [erreur, setErreur] = useState(false)
  const [envoye, setEnvoye] = useState(false)
  const choisir = (m) => { setMoyen(m); setErreur(false); setEnvoye(false) }
  const recevoir = () => { if (!moyen) { setErreur(true); return } setEnvoye(true) }
  return (
    <div className="paiement__racine" data-moyen={moyen}>
      <div className="paiement__moyens-1">
        {moyen === "wave" ? (
          <button className="paiement__choix-wave-2" type="button" role="radio" aria-checked="true" onClick={() => choisir("wave")}>
            <p className="paiement__libelle-1">{"Wave"}</p>
            <p className="paiement__coche-1">{"✓"}</p>
          </button>
        ) : (
          <button className="paiement__choix-wave-3" type="button" role="radio" aria-checked="false" onClick={() => choisir("wave")}>
            <p className="paiement__libelle-2">{"Wave"}</p>
            <p className="paiement__coche-2">{" "}</p>
          </button>
        )}
        {moyen === "orange" ? (
          <button className="paiement__choix-orange-money-2" type="button" role="radio" aria-checked="true" onClick={() => choisir("orange")}>
            <p className="paiement__libelle-3">{"Orange Money"}</p>
            <p className="paiement__coche-3">{"✓"}</p>
          </button>
        ) : (
          <button className="paiement__choix-orange-money-3" type="button" role="radio" aria-checked="false" onClick={() => choisir("orange")}>
            <p className="paiement__libelle-4">{"Orange Money"}</p>
            <p className="paiement__coche-4">{" "}</p>
          </button>
        )}
        {moyen === "virement" ? (
          <button className="paiement__choix-virement-2" type="button" role="radio" aria-checked="true" onClick={() => choisir("virement")}>
            <p className="paiement__libelle-5">{"Virement"}</p>
            <p className="paiement__coche-5">{"✓"}</p>
          </button>
        ) : (
          <button className="paiement__choix-virement-3" type="button" role="radio" aria-checked="false" onClick={() => choisir("virement")}>
            <p className="paiement__libelle-6">{"Virement"}</p>
            <p className="paiement__coche-6">{" "}</p>
          </button>
        )}
      </div>
      <div className="paiement__espace-1" aria-hidden="true" />
      {erreur && (
        <>
          <p className="paiement__erreur-1">{"Choisissez un moyen de paiement."}</p>
          <div className="paiement__espace-2" aria-hidden="true" />
        </>
      )}
      <Bouton className="paiement__bouton-recevoir-les-instruct-1" onClick={recevoir}>{"Recevoir les instructions"}</Bouton>
      {envoye && (
        <>
          <div className="paiement__espace-3" aria-hidden="true" />
          <p className="paiement__instructions-envoyees-simula-1">{"Instructions envoyées (simulation)."}</p>
          <div className="paiement__espace-4" aria-hidden="true" />
          <button className="paiement__test-acompte-recu-1" type="button" onClick={onRecu}>
            <p className="paiement__test-acompte-recu-2">{libelleTest}</p>
          </button>
        </>
      )}
      <div className="paiement__espace-5" aria-hidden="true" />
    </div>
  )
}
