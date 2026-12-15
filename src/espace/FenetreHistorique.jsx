import Bouton from '../devis/Bouton.jsx'
import './FenetreHistorique.css'

export default function FenetreHistorique({ onFermer, agir }) {
  const titre = "Historique"
  return (
    <div className="fenetrehistorique__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetrehistorique__voile-1" />
        <div className="fenetrehistorique__fenetre-1">
          <div className="fenetrehistorique__poignee-1" />
          <h3 className="fenetrehistorique__historique-1">{"Historique"}</h3>
          <p className="fenetrehistorique__recemment-1">{"RÉCEMMENT"}</p>
          <div className="fenetrehistorique__ligne-devis-accepte-1">
            <div className="fenetrehistorique__frame-1">
              <p className="fenetrehistorique__devis-accepte-1">{"Devis accepté"}</p>
              <p className="fenetrehistorique__maquettes-de-site-6-ecrans-v-1">{"Maquettes de site · 6 écrans, version mobile"}</p>
            </div>
            <p className="fenetrehistorique__x-1">{"›"}</p>
          </div>
          <p className="fenetrehistorique__plus-ancien-1">{"PLUS ANCIEN"}</p>
          <div className="fenetrehistorique__ligne-solde-recu-1">
            <div className="fenetrehistorique__frame-2">
              <p className="fenetrehistorique__solde-recu-1">{"Solde reçu"}</p>
              <p className="fenetrehistorique__audit-ux-express-site-de-res-1">{"Audit UX express · Site de réservation"}</p>
            </div>
            <p className="fenetrehistorique__x-2">{"›"}</p>
          </div>
          <div className="fenetrehistorique__ligne-rapport-pret-1">
            <div className="fenetrehistorique__frame-3">
              <p className="fenetrehistorique__rapport-pret-1">{"Rapport prêt"}</p>
              <p className="fenetrehistorique__audit-ux-express-site-de-res-2">{"Audit UX express · Site de réservation"}</p>
            </div>
            <p className="fenetrehistorique__x-3">{"›"}</p>
          </div>
          <div className="fenetrehistorique__ligne-acompte-recu-1">
            <div className="fenetrehistorique__frame-4">
              <p className="fenetrehistorique__acompte-recu-1">{"Acompte reçu"}</p>
              <p className="fenetrehistorique__audit-ux-express-site-de-res-3">{"Audit UX express · Site de réservation"}</p>
            </div>
            <p className="fenetrehistorique__x-4">{"›"}</p>
          </div>
          <div className="fenetrehistorique__ligne-demande-envoyee-1">
            <div className="fenetrehistorique__frame-5">
              <p className="fenetrehistorique__demande-envoyee-1">{"Demande envoyée"}</p>
              <p className="fenetrehistorique__audit-ux-express-site-de-res-4">{"Audit UX express · Site de réservation"}</p>
            </div>
            <p className="fenetrehistorique__x-5">{"›"}</p>
          </div>
        </div>
    </div>
  )
}
