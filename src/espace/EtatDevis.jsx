import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svga38de011 from '../assets/svg/trait-manuscrit-a38de011.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatDevis.css'

export default function EtatDevis({ ouvrir, agir }) {
  return (
    <main className="etatdevis__racine">
      <div className="etatdevis__titre-1">
        <h2 className="etatdevis__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatdevis__trait-manuscrit-1" src={svga38de011} alt="" aria-hidden="true" />
      </div>
      <div className="etatdevis__zone-bento-1">
        <div className="etatdevis__tuile-projet-1">
          <p className="etatdevis__libelle-1">{"Votre projet"}</p>
          <h3 className="etatdevis__titre-de-tuile-1">{"Devis prêt"}</h3>
          <button className="etatdevis__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatdevis__point-1-1" />
            <div className="etatdevis__trait-1" />
            <div className="etatdevis__point-2-1" />
            <div className="etatdevis__trait-2" />
            <div className="etatdevis__point-3-1" />
            <div className="etatdevis__trait-3" />
            <div className="etatdevis__point-4-1" />
            <div className="etatdevis__trait-4" />
            <div className="etatdevis__point-5-1" />
          </button>
          <p className="etatdevis__progression-1">{"Étape 3 sur 5 · Ensuite : vos maquettes"}</p>
          <p className="etatdevis__message-1">{"Maquettes d’application · rien ne démarre sans votre accord."}</p>
          <Bouton className="etatdevis__bouton-donner-mon-retour-1" onClick={() => agir("Voir mon devis")}>{"Voir mon devis"}</Bouton>
        </div>
        <div className="etatdevis__rangee-1">
          <button className="etatdevis__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatdevis__libelle-2">{"Mon devis"}</p>
            <div className="etatdevis__montant-1">
              <p className="etatdevis__montant-2">{"265 000"}</p>
              <p className="etatdevis__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatdevis__pastille-accepte-1">
              <p className="etatdevis__libelle-3">{"À répondre"}</p>
            </div>
          </button>
          <button className="etatdevis__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatdevis__libelle-4">{"Documents"}</p>
            <div className="etatdevis__motif-feuilles-1">
              <div className="etatdevis__feuille-1" />
              <div className="etatdevis__feuille-2" />
              <div className="etatdevis__feuille-3" />
            </div>
            <p className="etatdevis__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatdevis__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatdevis__libelle-5">{"Historique"}</p>
          <div className="etatdevis__ligne-maquettes-mobiles-envo-1">
            <img className="etatdevis__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatdevis__texte-1">
              <p className="etatdevis__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatdevis__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatdevis__ligne-devis-accepte-1">
            <img className="etatdevis__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatdevis__texte-2">
              <p className="etatdevis__titre-3">{"Devis accepté"}</p>
              <p className="etatdevis__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatdevis__ligne-demande-recue-1">
            <img className="etatdevis__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatdevis__texte-3">
              <p className="etatdevis__titre-4">{"Demande reçue"}</p>
              <p className="etatdevis__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatdevis__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatdevis__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatdevis__fleche-1">
            <img className="etatdevis__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
