import Bouton from '../devis/Bouton.jsx'
import './FenetrePaiementEchoue.css'

export default function FenetrePaiementEchoue({ onFermer, agir }) {
  const titre = "Paiement non abouti"
  return (
    <div className="fenetrepaiementechoue__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrepaiementechoue__voile-1" />
        <div className="fenetrepaiementechoue__fenetre-1">
          <div className="fenetrepaiementechoue__poignee-1" />
          <h3 className="fenetrepaiementechoue__paiement-non-abouti-1">{"Paiement non abouti"}</h3>
          <p className="fenetrepaiementechoue__reessayez-par-wave-ou-orange-1">{"Réessayez par Wave ou Orange Money, ou écrivez au designer sur WhatsApp."}</p>
          <Bouton className="fenetrepaiementechoue__bouton-1" onClick={() => agir("Réessayer")}>{"Réessayer"}</Bouton>
          <Bouton className="fenetrepaiementechoue__bouton-2" contour onClick={() => agir("Écrire sur WhatsApp")}>{"Écrire sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
