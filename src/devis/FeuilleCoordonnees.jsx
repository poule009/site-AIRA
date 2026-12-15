import Bouton from './Bouton.jsx'
import Champ from './Champ.jsx'
import Segments from './Segments.jsx'
import svg6b22db52 from '../assets/svg/vague-6b22db52.svg'
import './FeuilleCoordonnees.css'

export default function FeuilleCoordonnees({ onFermer, contact, maj, onValider }) {
  const titre = 'Vos coordonnées'
  const CANAUX = [{ valeur: 'whatsapp', libelle: 'WhatsApp' }, { valeur: 'email', libelle: 'E-mail' }]
  const joignable = contact.canal === 'whatsapp' ? contact.numero.replace(/\D/g, '').length >= 9 : /^\S+@\S+\.\S+$/.test(contact.email)
  const pret = contact.prenom.trim().length > 0 && joignable
  return (
    <div className="feuillecoordonnees__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuillecoordonnees__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuillecoordonnees__panneau-1">
          <div className="feuillecoordonnees__progression-1">
            <img className="feuillecoordonnees__vague-1" src={svg6b22db52} alt="" aria-hidden="true" />
            <p className="feuillecoordonnees__etape-1">{"Étape 3 sur 4"}</p>
          </div>
          <h2 className="feuillecoordonnees__vos-coordonnees-1">{"Vos coordonnées"}</h2>
          <div className="feuillecoordonnees__espace-1" aria-hidden="true" />
          <div className="feuillecoordonnees__bloc-1">
            <Champ className="feuillecoordonnees__champ-prenom-1" id="prenom" libelle="Prénom" valeur={contact.prenom} onChange={(v) => maj("prenom", v)} autoComplete="given-name" />
            <div className="feuillecoordonnees__bloc-2">
              <p className="feuillecoordonnees__repondez-moi-par-1">{"Répondez-moi par"}</p>
              <Segments className="feuillecoordonnees__selecteur-2-1" options={CANAUX} valeur={contact.canal} onChange={(v) => maj("canal", v)} />
            </div>
            <Champ className="feuillecoordonnees__champ-numero-whatsapp-1" id="joindre" libelle={contact.canal === "whatsapp" ? "Numéro WhatsApp" : "Adresse e-mail"} valeur={contact.canal === "whatsapp" ? contact.numero : contact.email} onChange={(v) => maj(contact.canal === "whatsapp" ? "numero" : "email", v)} placeholder={contact.canal === "whatsapp" ? "77 123 45 67" : "awa@agence-exemple.sn"} type={contact.canal === "whatsapp" ? "tel" : "email"} inputMode={contact.canal === "whatsapp" ? "tel" : "email"} autoComplete={contact.canal === "whatsapp" ? "tel" : "email"} />
          </div>
          <div className="feuillecoordonnees__espace-2" aria-hidden="true" />
          <p className="feuillecoordonnees__vos-coordonnees-servent-a-ga-1">{"Vos coordonnées servent à garder votre devis"}<br />{"et à créer votre espace de suivi."}</p>
          <div className="feuillecoordonnees__espace-3" aria-hidden="true" />
          <Bouton className="feuillecoordonnees__bouton-1" inactif={!pret} onClick={onValider}>Valider mon devis</Bouton>
        </div>
    </div>
  )
}
