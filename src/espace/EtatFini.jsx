import Bouton from '../devis/Bouton.jsx'
import svg00c85e13 from '../assets/svg/trait-manuscrit-00c85e13.svg'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatFini.css'

export default function EtatFini({ ouvrir, agir }) {
  return (
    <main className="etatfini__racine">
      <div className="etatfini__titre-1">
        <h2 className="etatfini__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatfini__trait-manuscrit-1" src={svg00c85e13} alt="" aria-hidden="true" />
      </div>
      <div className="etatfini__zone-bento-1">
        <div className="etatfini__tuile-projet-1">
          <p className="etatfini__libelle-1">{"Votre projet"}</p>
          <h3 className="etatfini__titre-de-tuile-1">{"Projet terminé"}</h3>
          <button className="etatfini__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatfini__point-1-1" />
            <div className="etatfini__trait-1" />
            <div className="etatfini__point-2-1" />
            <div className="etatfini__trait-2" />
            <div className="etatfini__point-3-1" />
            <div className="etatfini__trait-3" />
            <div className="etatfini__point-4-1" />
            <div className="etatfini__trait-4" />
            <div className="etatfini__point-5-1" />
          </button>
          <p className="etatfini__progression-1">{"Étape 5 sur 5 · Livré"}</p>
          <p className="etatfini__message-1">{"Merci pour votre confiance. Tous vos fichiers sont à consulter."}</p>
          <Bouton className="etatfini__bouton-donner-mon-retour-1" onClick={() => agir("Voir mes documents")}>{"Voir mes documents"}</Bouton>
        </div>
        <div className="etatfini__rangee-1">
          <button className="etatfini__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatfini__libelle-2">{"Mon devis"}</p>
            <div className="etatfini__montant-1">
              <p className="etatfini__montant-2">{"265 000"}</p>
              <p className="etatfini__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatfini__pastille-accepte-1">
              <p className="etatfini__libelle-3">{"Accepté"}</p>
            </div>
          </button>
          <button className="etatfini__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatfini__libelle-4">{"Documents"}</p>
            <div className="etatfini__motif-feuilles-1">
              <div className="etatfini__feuille-1" />
              <div className="etatfini__feuille-2" />
              <div className="etatfini__feuille-3" />
            </div>
            <p className="etatfini__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatfini__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatfini__libelle-5">{"Historique"}</p>
          <div className="etatfini__ligne-maquettes-mobiles-envo-1">
            <img className="etatfini__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatfini__texte-1">
              <p className="etatfini__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatfini__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatfini__ligne-devis-accepte-1">
            <img className="etatfini__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatfini__texte-2">
              <p className="etatfini__titre-3">{"Devis accepté"}</p>
              <p className="etatfini__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatfini__ligne-demande-recue-1">
            <img className="etatfini__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatfini__texte-3">
              <p className="etatfini__titre-4">{"Demande reçue"}</p>
              <p className="etatfini__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatfini__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatfini__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatfini__fleche-1">
            <img className="etatfini__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
