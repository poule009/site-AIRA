import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgc5db50e8 from '../assets/svg/trait-manuscrit-c5db50e8.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatSolde.css'

export default function EtatSolde({ ouvrir, agir }) {
  return (
    <main className="etatsolde__racine">
      <div className="etatsolde__titre-1">
        <h2 className="etatsolde__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatsolde__trait-manuscrit-1" src={svgc5db50e8} alt="" aria-hidden="true" />
      </div>
      <div className="etatsolde__zone-bento-1">
        <div className="etatsolde__tuile-projet-1">
          <p className="etatsolde__libelle-1">{"Votre projet"}</p>
          <h3 className="etatsolde__titre-de-tuile-1">{"Solde à payer"}</h3>
          <button className="etatsolde__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatsolde__point-1-1" />
            <div className="etatsolde__trait-1" />
            <div className="etatsolde__point-2-1" />
            <div className="etatsolde__trait-2" />
            <div className="etatsolde__point-3-1" />
            <div className="etatsolde__trait-3" />
            <div className="etatsolde__point-4-1" />
            <div className="etatsolde__trait-4" />
            <div className="etatsolde__point-5-1" />
          </button>
          <p className="etatsolde__progression-1">{"Étape 4 sur 5 · Ensuite : la livraison"}</p>
          <p className="etatsolde__message-1">{"Le rapport complet s’ouvre après le solde."}</p>
          <Bouton className="etatsolde__bouton-donner-mon-retour-1" onClick={() => agir("Régler le solde")}>{"Régler le solde"}</Bouton>
        </div>
        <div className="etatsolde__rangee-1">
          <button className="etatsolde__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatsolde__libelle-2">{"Mon devis"}</p>
            <div className="etatsolde__montant-1">
              <p className="etatsolde__montant-2">{"265 000"}</p>
              <p className="etatsolde__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatsolde__pastille-accepte-1">
              <p className="etatsolde__libelle-3">{"Accepté"}</p>
            </div>
          </button>
          <button className="etatsolde__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatsolde__libelle-4">{"Documents"}</p>
            <div className="etatsolde__motif-feuilles-1">
              <div className="etatsolde__feuille-1" />
              <div className="etatsolde__feuille-2" />
              <div className="etatsolde__feuille-3" />
            </div>
            <p className="etatsolde__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatsolde__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatsolde__libelle-5">{"Historique"}</p>
          <div className="etatsolde__ligne-maquettes-mobiles-envo-1">
            <img className="etatsolde__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatsolde__texte-1">
              <p className="etatsolde__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatsolde__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatsolde__ligne-devis-accepte-1">
            <img className="etatsolde__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatsolde__texte-2">
              <p className="etatsolde__titre-3">{"Devis accepté"}</p>
              <p className="etatsolde__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatsolde__ligne-demande-recue-1">
            <img className="etatsolde__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatsolde__texte-3">
              <p className="etatsolde__titre-4">{"Demande reçue"}</p>
              <p className="etatsolde__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatsolde__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatsolde__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatsolde__fleche-1">
            <img className="etatsolde__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
