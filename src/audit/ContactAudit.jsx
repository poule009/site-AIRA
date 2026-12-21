import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAudit } from './AuditContext.jsx'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import Progression from './Progression.jsx'
import ChoixLigne from './ChoixLigne.jsx'
import ChampAudit from './ChampAudit.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './ContactAudit.css'
import { retourSur } from '../retour.js'

export default function ContactAudit({ onMenu }) {
  const navigate = useNavigate()
  const d = useAudit()
  const [erreur, setErreur] = useState(false)
  const joignable = d.canal === 'whatsapp' ? d.numero.replace(/\D/g, '').length >= 9 : /^\S+@\S+\.\S+$/.test(d.email)
  const pret = d.prenom.trim().length > 0 && joignable
  const retour = () => retourSur(navigate)
  const envoyer = () => { if (!pret) { setErreur(true); return } d.envoyer().then(() => navigate('/audit/envoyee')) }
  return (
    <main className="contactaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <Progression className="contactaudit__progression-1" etape={2} />
      <div className="contactaudit__section-1">
        <div className="contactaudit__espace-1" aria-hidden="true" />
        <h2 className="contactaudit__ou-vous-repondre-1">{"Où vous"}<br />{"répondre ?"}</h2>
        <img className="contactaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="contactaudit__espace-2" aria-hidden="true" />
      </div>
      <div className="contactaudit__formulaire-contact-1">
        <ChampAudit className="contactaudit__champ-prenom-1" id="prenom" libelle="Prénom" valeur={d.prenom} onChange={(v) => d.maj("prenom", v)} placeholder="Touchez pour écrire" autoComplete="given-name" />
        <div className="contactaudit__espace-3" aria-hidden="true" />
        <p className="contactaudit__repondez-moi-par-1">{"Répondez-moi par"}</p>
        <div className="contactaudit__espace-4" aria-hidden="true" />
        <div className="contactaudit__canaux-1">
          <ChoixLigne className="contactaudit__choix-whatsapp-1" libelle="WhatsApp" selectionne={d.canal === "whatsapp"} onClick={() => d.maj("canal", "whatsapp")} />
          <ChoixLigne className="contactaudit__choix-e-mail-1" libelle="E-mail" selectionne={d.canal === "email"} onClick={() => d.maj("canal", "email")} />
        </div>
        <div className="contactaudit__espace-5" aria-hidden="true" />
        <ChampAudit className="contactaudit__champ-contact-1" id="contact" libelle={d.canal === "whatsapp" ? "Numéro WhatsApp" : "Adresse e-mail"} valeur={d.canal === "whatsapp" ? d.numero : d.email} onChange={(v) => d.maj(d.canal === "whatsapp" ? "numero" : "email", v)} placeholder={d.canal === "whatsapp" ? "Exemple : 77 000 00 00" : "Exemple : prenom@agence.sn"} type={d.canal === "whatsapp" ? "tel" : "email"} inputMode={d.canal === "whatsapp" ? "tel" : "email"} autoComplete={d.canal === "whatsapp" ? "tel" : "email"} />
        <div className="contactaudit__espace-6" aria-hidden="true" />
        <div className="contactaudit__recapitulatif-1">
          <p className="contactaudit__audit-ux-express-1">{"Audit UX express"}</p>
          <p className="contactaudit__une-tache-verifiee-200-000-f-1">{"Une tâche vérifiée"}<br />{"200 000 FCFA · 5 jours ouvrés"}</p>
        </div>
        <div className="contactaudit__espace-7" aria-hidden="true" />
        <>
        {erreur && !pret && (
          <>
      <p className="contactaudit__msg-erreur-1">{"Indiquez votre prénom et votre contact."}</p>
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
