import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgb738ed9c from '../assets/svg/trait-manuscrit-b738ed9c.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatRefus.css'

export default function EtatRefus({ ouvrir, agir }) {
  return (
    <main className="etatrefus__racine">
      <div className="etatrefus__titre-1">
        <h2 className="etatrefus__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatrefus__trait-manuscrit-1" src={svgb738ed9c} alt="" aria-hidden="true" />
      </div>
      <div className="etatrefus__zone-bento-1">
        <div className="etatrefus__tuile-projet-1">
          <p className="etatrefus__libelle-1">{"Votre projet"}</p>
          <h3 className="etatrefus__titre-de-tuile-1">{"Devis refusé"}</h3>
          <p className="etatrefus__message-1">{"Rien ne démarre. Vous pouvez demander un nouveau devis."}</p>
          <Bouton className="etatrefus__bouton-donner-mon-retour-1" onClick={() => agir("Demander un devis")}>{"Demander un devis"}</Bouton>
        </div>
        <div className="etatrefus__rangee-1">
          <button className="etatrefus__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatrefus__libelle-2">{"Mon devis"}</p>
            <div className="etatrefus__montant-1">
              <p className="etatrefus__montant-2">{"265 000"}</p>
              <p className="etatrefus__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatrefus__pastille-accepte-1">
              <p className="etatrefus__libelle-3">{"Refusé"}</p>
            </div>
          </button>
          <button className="etatrefus__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatrefus__libelle-4">{"Documents"}</p>
            <div className="etatrefus__motif-feuilles-1">
              <div className="etatrefus__feuille-1" />
              <div className="etatrefus__feuille-2" />
              <div className="etatrefus__feuille-3" />
            </div>
            <p className="etatrefus__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatrefus__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatrefus__libelle-5">{"Historique"}</p>
          <div className="etatrefus__ligne-maquettes-mobiles-envo-1">
            <img className="etatrefus__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatrefus__texte-1">
              <p className="etatrefus__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatrefus__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatrefus__ligne-devis-accepte-1">
            <img className="etatrefus__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatrefus__texte-2">
              <p className="etatrefus__titre-3">{"Devis accepté"}</p>
              <p className="etatrefus__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatrefus__ligne-demande-recue-1">
            <img className="etatrefus__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatrefus__texte-3">
              <p className="etatrefus__titre-4">{"Demande reçue"}</p>
              <p className="etatrefus__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatrefus__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatrefus__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatrefus__fleche-1">
            <img className="etatrefus__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
