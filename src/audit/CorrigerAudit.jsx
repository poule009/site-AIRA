import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import { envoyerDemande } from '../devis/envoi.js'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './CorrigerAudit.css'
import { retourSur } from '../retour.js'

export default function CorrigerAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const envoyer = () => { envoyerDemande('audit-correction', {}); navigate('/audit/correction-demandee') }
  return (
    <main className="corrigeraudit__racine">
      <HeaderAudit onRetour={retour} onMenu={onMenu} />
      <div className="corrigeraudit__section-1">
        <p className="corrigeraudit__mon-espace-1">{"Mon espace"}</p>
        <div className="corrigeraudit__espace-1" aria-hidden="true" />
        <h2 className="corrigeraudit__faire-corriger-1">{"Faire"}<br />{"corriger."}</h2>
        <img className="corrigeraudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="corrigeraudit__espace-2" aria-hidden="true" />
        <p className="corrigeraudit__votre-demande-reprend-votre--1">{"Votre demande reprend votre audit."}<br />{"Vous n’avez rien à répéter."}</p>
        <div className="corrigeraudit__espace-3" aria-hidden="true" />
        <div className="corrigeraudit__liste-1">
          <div className="corrigeraudit__fiche-produit-1">
            <div className="corrigeraudit__ligne-1">
              <p className="corrigeraudit__produit-1">{"Produit"}</p>
              <p className="corrigeraudit__exemple-produit-sn-1">{"exemple-produit.sn"}</p>
            </div>
            <div className="corrigeraudit__rectangle-1" />
          </div>
          <div className="corrigeraudit__fiche-tache-verifiee-1">
            <div className="corrigeraudit__ligne-2">
              <p className="corrigeraudit__tache-verifiee-1">{"Tâche vérifiée"}</p>
              <p className="corrigeraudit__commander-1">{"Commander"}</p>
            </div>
            <div className="corrigeraudit__rectangle-2" />
          </div>
        </div>
        <div className="corrigeraudit__espace-4" aria-hidden="true" />
        <p className="corrigeraudit__problemes-repris-1">{"Problèmes repris"}</p>
        <div className="corrigeraudit__espace-5" aria-hidden="true" />
        <div className="corrigeraudit__liste-2">
          <div className="corrigeraudit__etape-le-bouton-est-cache-1">
            <div className="corrigeraudit__pastille-1">
              <p className="corrigeraudit__x-1">{"✕"}</p>
            </div>
            <div className="corrigeraudit__texte-1">
              <p className="corrigeraudit__le-bouton-est-cache-1">{"Le bouton est caché"}</p>
            </div>
          </div>
          <div className="corrigeraudit__etape-le-prix-arrive-trop-ta-1">
            <div className="corrigeraudit__pastille-2">
              <p className="corrigeraudit__x-2">{"!"}</p>
            </div>
            <div className="corrigeraudit__texte-2">
              <p className="corrigeraudit__le-prix-arrive-trop-tard-1">{"Le prix arrive trop tard"}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="corrigeraudit__vague-de-section-1">
        <img className="corrigeraudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="corrigeraudit__section-2">
        <h2 className="corrigeraudit__un-devis-a-part-1">{"Un devis à part."}</h2>
        <div className="corrigeraudit__espace-6" aria-hidden="true" />
        <p className="corrigeraudit__les-corrections-ne-sont-pas--1">{"Les corrections ne sont pas comprises dans l’audit. Nous vous envoyons un autre devis, selon la liste des écrans."}</p>
        <div className="corrigeraudit__espace-7" aria-hidden="true" />
        <Bouton className="corrigeraudit__bouton-envoyer-ma-demande-1" onClick={() => envoyer()}>{"Envoyer ma demande"}</Bouton>
      </div>
    </main>
  )
}
