import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svg97c2fd34 from '../assets/svg/trait-manuscrit-97c2fd34.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatAcompte.css'

export default function EtatAcompte({ ouvrir, agir }) {
  return (
    <main className="etatacompte__racine">
      <div className="etatacompte__titre-1">
        <h2 className="etatacompte__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatacompte__trait-manuscrit-1" src={svg97c2fd34} alt="" aria-hidden="true" />
      </div>
      <div className="etatacompte__zone-bento-1">
        <div className="etatacompte__tuile-projet-1">
          <p className="etatacompte__libelle-1">{"Votre projet"}</p>
          <h3 className="etatacompte__titre-de-tuile-1">{"Acompte à payer"}</h3>
          <button className="etatacompte__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatacompte__point-1-1" />
            <div className="etatacompte__trait-1" />
            <div className="etatacompte__point-2-1" />
            <div className="etatacompte__trait-2" />
            <div className="etatacompte__point-3-1" />
            <div className="etatacompte__trait-3" />
            <div className="etatacompte__point-4-1" />
            <div className="etatacompte__trait-4" />
            <div className="etatacompte__point-5-1" />
          </button>
          <p className="etatacompte__progression-1">{"Étape 3 sur 5 · Ensuite : vos maquettes"}</p>
          <p className="etatacompte__message-1">{"Le rapport démarre dès que la première moitié est payée."}</p>
          <Bouton className="etatacompte__bouton-donner-mon-retour-1" onClick={() => agir("Payer l’acompte")}>{"Payer l’acompte"}</Bouton>
        </div>
        <div className="etatacompte__rangee-1">
          <button className="etatacompte__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatacompte__libelle-2">{"Mon devis"}</p>
            <div className="etatacompte__montant-1">
              <p className="etatacompte__montant-2">{"265 000"}</p>
              <p className="etatacompte__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatacompte__pastille-accepte-1">
              <p className="etatacompte__libelle-3">{"Accepté"}</p>
            </div>
          </button>
          <button className="etatacompte__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatacompte__libelle-4">{"Documents"}</p>
            <div className="etatacompte__motif-feuilles-1">
              <div className="etatacompte__feuille-1" />
              <div className="etatacompte__feuille-2" />
              <div className="etatacompte__feuille-3" />
            </div>
            <p className="etatacompte__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatacompte__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatacompte__libelle-5">{"Historique"}</p>
          <div className="etatacompte__ligne-maquettes-mobiles-envo-1">
            <img className="etatacompte__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatacompte__texte-1">
              <p className="etatacompte__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatacompte__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatacompte__ligne-devis-accepte-1">
            <img className="etatacompte__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatacompte__texte-2">
              <p className="etatacompte__titre-3">{"Devis accepté"}</p>
              <p className="etatacompte__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatacompte__ligne-demande-recue-1">
            <img className="etatacompte__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatacompte__texte-3">
              <p className="etatacompte__titre-4">{"Demande reçue"}</p>
              <p className="etatacompte__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatacompte__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatacompte__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatacompte__fleche-1">
            <img className="etatacompte__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
