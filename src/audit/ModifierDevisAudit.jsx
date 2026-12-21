import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import { useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './ModifierDevisAudit.css'
import { retourSur } from '../retour.js'

export default function ModifierDevisAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const [texte, setTexte] = useState('')
  const envoyer = () => { envoyerDemande('audit-modification', { texte }); navigate('/audit/devis/modification-demandee') }
  return (
    <main className="modifierdevisaudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="modifierdevisaudit__section-1">
        <p className="modifierdevisaudit__mon-espace-1">{"Mon espace"}</p>
        <div className="modifierdevisaudit__espace-1" aria-hidden="true" />
        <h2 className="modifierdevisaudit__modifier-le-devis-1">{"Modifier"}<br />{"le devis."}</h2>
        <img className="modifierdevisaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="modifierdevisaudit__espace-2" aria-hidden="true" />
        <p className="modifierdevisaudit__dites-nous-ce-qu-il-faut-cha-1">{"Dites-nous ce qu’il faut changer. Nous vous répondons ensuite."}</p>
      </div>
      <div className="modifierdevisaudit__formulaire-modification-1">
        <div className="modifierdevisaudit__zone-1">
          <p className="modifierdevisaudit__libelle-1">{"Que faut-il changer ?"}</p>
          <textarea className="modifierdevisaudit__zone-saisie-1" aria-label="Que faut-il changer ?" value={texte} onChange={(e) => setTexte(e.target.value)}>
            <p className="modifierdevisaudit__valeur-1">{"Touchez pour écrire"}</p>
          </textarea>
          <p className="modifierdevisaudit__aide-1">{"Exemple : vérifier une autre tâche, ou l’ordinateur au lieu du téléphone."}</p>
        </div>
        <div className="modifierdevisaudit__espace-3" aria-hidden="true" />
        <Bouton className="modifierdevisaudit__bouton-envoyer-ma-demande-1" inactif={!texte.trim()} onClick={() => envoyer()}>{"Envoyer ma demande"}</Bouton>
        <div className="modifierdevisaudit__espace-4" aria-hidden="true" />
      </div>
    </main>
  )
}
