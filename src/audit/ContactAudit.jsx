import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAudit } from './AuditContext.jsx'
import Bouton from '../devis/Bouton.jsx'
import BarreTunnel from '../tunnel/BarreTunnel.jsx'
import ChampAudit from './ChampAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './ContactAudit.css'
import { retourSur } from '../retour.js'

export default function ContactAudit() {
  const navigate = useNavigate()
  const d = useAudit()
  const [erreur, setErreur] = useState(false)
  const joignable = /^\S+@\S+\.\S+$/.test(d.email.trim())
  const pret = d.prenom.trim().length > 0 && joignable
  const retour = () => retourSur(navigate)
  const envoyer = () => { if (!pret) { setErreur(true); return } d.envoyer().then((parti) => { if (parti) navigate('/audit/envoyee') }) }
  return (
    <main className="contactaudit__racine">
      <BarreTunnel etape={2} total={2} onRetour={retour} onAide={() => navigate('/aide')} />
      <div className="contactaudit__section-1">
        <div className="contactaudit__espace-1" aria-hidden="true" />
        <h2 className="contactaudit__ou-vous-repondre-1">{"Où vous"}<br />{"répondre ?"}</h2>
        <img className="contactaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="contactaudit__espace-2" aria-hidden="true" />
      </div>
      <div className="contactaudit__formulaire-contact-1">
        <ChampAudit className="contactaudit__champ-prenom-1" id="prenom" libelle="Prénom" valeur={d.prenom} onChange={(v) => d.maj("prenom", v)} placeholder="Touchez pour écrire" autoComplete="given-name" />
        <div className="contactaudit__espace-3" aria-hidden="true" />
        <ChampAudit className="contactaudit__champ-contact-1" id="contact" libelle="Adresse e-mail" valeur={d.email} onChange={(v) => d.maj("email", v)} placeholder="Exemple : prenom@agence.sn" type="email" inputMode="email" autoComplete="email" />
        <div className="contactaudit__espace-5" aria-hidden="true" />
        <ChampAudit className="contactaudit__champ-contact-1" id="numero" libelle="Numéro WhatsApp (facultatif)" valeur={d.numero} onChange={(v) => d.maj("numero", v)} placeholder="Exemple : 77 000 00 00" type="tel" inputMode="tel" autoComplete="tel" />
        <div className="contactaudit__espace-6" aria-hidden="true" />
        <div className="contactaudit__recapitulatif-1">
          <p className="contactaudit__audit-ux-express-1">{"Audit UX express"}</p>
          <p className="contactaudit__une-tache-verifiee-200-000-f-1">{"Une tâche vérifiée"}<br />{"200 000 FCFA · 5 jours ouvrés"}</p>
        </div>
        <div className="contactaudit__espace-7" aria-hidden="true" />
        <>
        {erreur && !pret && (
          <>
      <p className="contactaudit__msg-erreur-1">{"Indiquez votre prénom et votre adresse e-mail."}</p>
      <div className="contactaudit__espace-8" aria-hidden="true" />
          </>
        )}
        <Bouton className="contactaudit__bouton-envoyer-ma-demande-1" onClick={envoyer}>Envoyer ma demande</Bouton>
      </>
        <div className="contactaudit__espace-9" aria-hidden="true" />
        <p className="contactaudit__vos-coordonnees-servent-a-re-1">{"Vos coordonnées servent à répondre à votre demande et à créer votre espace de suivi."}</p>
        <div className="contactaudit__espace-10" aria-hidden="true" />
      </div>
      <div className="contactaudit__barre-fixe-1">
        <p className="contactaudit__rappel-de-prix-1">{"200 000 FCFA · rapport en 5 jours ouvrés"}</p>
        <Bouton className="contactaudit__bouton-envoyer-ma-demande-2" onClick={envoyer}>Envoyer ma demande</Bouton>
      </div>
    </main>
  )
}
