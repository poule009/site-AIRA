import Bouton from '../devis/Bouton.jsx'
import './FenetreDetailAudit.css'

export default function FenetreDetailAudit({ onFermer, agir }) {
  const titre = "Audit UX express"
  return (
    <div className="fenetredetailaudit__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredetailaudit__voile-1" />
        <div className="fenetredetailaudit__fenetre-1">
          <div className="fenetredetailaudit__poignee-1" />
          <h3 className="fenetredetailaudit__audit-ux-express-1">{"Audit UX express"}</h3>
          <p className="fenetredetailaudit__ou-en-est-on-1">{"Où en est-on ?"}</p>
          <div className="fenetredetailaudit__ligne-acompte-1">
            <div className="fenetredetailaudit__frame-1">
              <p className="fenetredetailaudit__acompte-1">{"Acompte"}</p>
            </div>
            <div className="fenetredetailaudit__pastille-1">
              <p className="fenetredetailaudit__libelle-1">{"Reçu"}</p>
            </div>
          </div>
          <div className="fenetredetailaudit__ligne-rapport-1">
            <div className="fenetredetailaudit__frame-2">
              <p className="fenetredetailaudit__rapport-1">{"Rapport"}</p>
            </div>
            <div className="fenetredetailaudit__pastille-2">
              <p className="fenetredetailaudit__libelle-2">{"Prêt"}</p>
            </div>
          </div>
          <Bouton className="fenetredetailaudit__bouton-1" onClick={() => agir("Voir le rapport")}>{"Voir le rapport"}</Bouton>
          <Bouton className="fenetredetailaudit__bouton-2" contour onClick={() => agir("Écrire à l’équipe sur WhatsApp")}>{"Écrire à l’équipe sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
