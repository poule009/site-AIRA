import Bouton from '../devis/Bouton.jsx'
import './FenetreDetailSite.css'

export default function FenetreDetailSite({ onFermer, agir }) {
  const titre = "Maquettes de site"
  return (
    <div className="fenetredetailsite__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetredetailsite__voile-1" />
        <div className="fenetredetailsite__fenetre-1">
          <div className="fenetredetailsite__poignee-1" />
          <h3 className="fenetredetailsite__maquettes-de-site-1">{"Maquettes de site"}</h3>
          <p className="fenetredetailsite__6-ecrans-version-mobile-un-t-1">{"6 écrans, version mobile · un tour de retours est compris."}</p>
          <div className="fenetredetailsite__ligne-prix-confirme-1">
            <div className="fenetredetailsite__frame-1">
              <p className="fenetredetailsite__prix-confirme-1">{"Prix confirmé"}</p>
            </div>
            <div className="fenetredetailsite__pastille-1">
              <p className="fenetredetailsite__libelle-1">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetredetailsite__ligne-votre-accord-1">
            <div className="fenetredetailsite__frame-2">
              <p className="fenetredetailsite__votre-accord-1">{"Votre accord"}</p>
            </div>
            <div className="fenetredetailsite__pastille-2">
              <p className="fenetredetailsite__libelle-2">{"Fait"}</p>
            </div>
          </div>
          <div className="fenetredetailsite__ligne-maquettes-1">
            <div className="fenetredetailsite__frame-3">
              <p className="fenetredetailsite__maquettes-1">{"Maquettes"}</p>
            </div>
            <div className="fenetredetailsite__pastille-3">
              <p className="fenetredetailsite__libelle-3">{"En cours"}</p>
            </div>
          </div>
          <div className="fenetredetailsite__ligne-livraison-1">
            <div className="fenetredetailsite__frame-4">
              <p className="fenetredetailsite__livraison-1">{"Livraison"}</p>
            </div>
            <div className="fenetredetailsite__pastille-4">
              <p className="fenetredetailsite__libelle-4">{"À venir"}</p>
            </div>
          </div>
          <p className="fenetredetailsite__merci-nous-preparons-vos-maq-1">{"Merci. Nous préparons vos maquettes. Vous serez prévenu dès que le prototype est prêt."}</p>
          <Bouton className="fenetredetailsite__bouton-1" contour onClick={() => agir("Écrire à l’équipe sur WhatsApp")}>{"Écrire à l’équipe sur WhatsApp"}</Bouton>
        </div>
    </div>
  )
}
