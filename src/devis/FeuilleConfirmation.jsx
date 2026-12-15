import Bouton from './Bouton.jsx'
import svg049be2f9 from '../assets/svg/vague-049be2f9.svg'
import svg04a24011 from '../assets/svg/coche-de-succes-04a24011.svg'
import './FeuilleConfirmation.css'

export default function FeuilleConfirmation({ contact, onModifier, onSuivre, onAide, onFermer }) {
  const titre = 'Demande envoyée'
  const valeur = contact.canal === 'whatsapp' ? contact.numero : contact.email
  return (
    <div className="feuilleconfirmation__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleconfirmation__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleconfirmation__panneau-1">
          <div className="feuilleconfirmation__progression-1">
            <img className="feuilleconfirmation__vague-1" src={svg049be2f9} alt="" aria-hidden="true" />
            <p className="feuilleconfirmation__etape-1">{"Étape 4 sur 4"}</p>
          </div>
          <img className="feuilleconfirmation__coche-de-succes-1" src={svg04a24011} alt="" aria-hidden="true" />
          <div className="feuilleconfirmation__espace-1" aria-hidden="true" />
          <h2 className="feuilleconfirmation__demande-envoyee-1">{"Demande envoyée."}</h2>
          <div className="feuilleconfirmation__espace-2" aria-hidden="true" />
          <p className="feuilleconfirmation__votre-prix-est-ferme-hors-pa-1">{"Votre prix est ferme, hors page à chiffrer."}</p>
          <div className="feuilleconfirmation__espace-3" aria-hidden="true" />
          <p className="feuilleconfirmation__votre-numero-whatsapp-1">{contact.canal === "whatsapp" ? "Votre numéro WhatsApp" : "Votre adresse e-mail"}</p>
          <p className="feuilleconfirmation__77-123-45-67-1">{valeur}</p>
          <button className="feuilleconfirmation__modifier-le-numero-1" type="button" onClick={onModifier}>
            <p className="feuilleconfirmation__modifier-le-numero-2">{contact.canal === "whatsapp" ? "Modifier le numéro" : "Modifier l’adresse"}</p>
          </button>
          <div className="feuilleconfirmation__espace-4" aria-hidden="true" />
          <Bouton className="feuilleconfirmation__bouton-1" onClick={onSuivre}>Suivre ma demande</Bouton>
          <button className="feuilleconfirmation__besoin-d-aide-1" type="button" onClick={onAide}>
            <p className="feuilleconfirmation__besoin-d-aide-2">{"Besoin d’aide ?"}</p>
          </button>
        </div>
    </div>
  )
}
