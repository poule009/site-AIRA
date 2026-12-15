import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svg66081707 from '../assets/svg/trait-manuscrit-66081707.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatBento.css'

export default function EtatBento({ ouvrir, agir }) {
  return (
    <main className="etatbento__racine">
      <div className="etatbento__titre-1">
        <h2 className="etatbento__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatbento__trait-manuscrit-1" src={svg66081707} alt="" aria-hidden="true" />
      </div>
      <div className="etatbento__zone-bento-1">
        <div className="etatbento__tuile-projet-1">
          <p className="etatbento__libelle-1">{"Votre projet"}</p>
          <h3 className="etatbento__titre-de-tuile-1">{"Maquettes en cours"}</h3>
          <button className="etatbento__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatbento__point-1-1" />
            <div className="etatbento__trait-1" />
            <div className="etatbento__point-2-1" />
            <div className="etatbento__trait-2" />
            <div className="etatbento__point-3-1" />
            <div className="etatbento__trait-3" />
            <div className="etatbento__point-4-1" />
            <div className="etatbento__trait-4" />
            <div className="etatbento__point-5-1" />
          </button>
          <p className="etatbento__progression-1">{"Étape 4 sur 5 · Ensuite : la livraison"}</p>
          <p className="etatbento__message-1">{"Nous attendons vos remarques sur les maquettes mobiles, jeudi."}</p>
          <Bouton className="etatbento__bouton-donner-mon-retour-1" onClick={() => agir("Donner mon retour")}>{"Donner mon retour"}</Bouton>
        </div>
        <div className="etatbento__rangee-1">
          <button className="etatbento__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatbento__libelle-2">{"Mon devis"}</p>
            <div className="etatbento__montant-1">
              <p className="etatbento__montant-2">{"265 000"}</p>
              <p className="etatbento__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatbento__pastille-accepte-1">
              <p className="etatbento__libelle-3">{"Accepté"}</p>
            </div>
          </button>
          <button className="etatbento__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatbento__libelle-4">{"Documents"}</p>
            <div className="etatbento__motif-feuilles-1">
              <div className="etatbento__feuille-1" />
              <div className="etatbento__feuille-2" />
              <div className="etatbento__feuille-3" />
            </div>
            <p className="etatbento__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatbento__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatbento__libelle-5">{"Historique"}</p>
          <div className="etatbento__ligne-maquettes-mobiles-envo-1">
            <img className="etatbento__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatbento__texte-1">
              <p className="etatbento__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatbento__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatbento__ligne-devis-accepte-1">
            <img className="etatbento__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatbento__texte-2">
              <p className="etatbento__titre-3">{"Devis accepté"}</p>
              <p className="etatbento__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatbento__ligne-demande-recue-1">
            <img className="etatbento__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatbento__texte-3">
              <p className="etatbento__titre-4">{"Demande reçue"}</p>
              <p className="etatbento__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatbento__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatbento__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatbento__fleche-1">
            <img className="etatbento__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
