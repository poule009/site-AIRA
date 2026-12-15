import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svgc084160a from '../assets/svg/trait-manuscrit-c084160a.svg'
import svgf6b212fb from '../assets/svg/point-f6b212fb.svg'
import './EtatProto.css'

export default function EtatProto({ ouvrir, agir }) {
  return (
    <main className="etatproto__racine">
      <div className="etatproto__titre-1">
        <h2 className="etatproto__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatproto__trait-manuscrit-1" src={svgc084160a} alt="" aria-hidden="true" />
      </div>
      <div className="etatproto__zone-bento-1">
        <div className="etatproto__tuile-projet-1">
          <p className="etatproto__libelle-1">{"Votre projet"}</p>
          <h3 className="etatproto__titre-de-tuile-1">{"Prototype prêt"}</h3>
          <button className="etatproto__stepper-1" type="button" aria-label="Voir le suivi du projet" onClick={() => ouvrir("suivi")}>
            <div className="etatproto__point-1-1" />
            <div className="etatproto__trait-1" />
            <div className="etatproto__point-2-1" />
            <div className="etatproto__trait-2" />
            <div className="etatproto__point-3-1" />
            <div className="etatproto__trait-3" />
            <div className="etatproto__point-4-1" />
            <div className="etatproto__trait-4" />
            <div className="etatproto__point-5-1" />
          </button>
          <p className="etatproto__progression-1">{"Étape 4 sur 5 · Ensuite : la livraison"}</p>
          <p className="etatproto__message-1">{"Maquettes de site · un tour de retours est compris."}</p>
          <Bouton className="etatproto__bouton-donner-mon-retour-1" onClick={() => agir("Essayer le prototype")}>{"Essayer le prototype"}</Bouton>
        </div>
        <div className="etatproto__rangee-1">
          <button className="etatproto__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatproto__libelle-2">{"Mon devis"}</p>
            <div className="etatproto__montant-1">
              <p className="etatproto__montant-2">{"265 000"}</p>
              <p className="etatproto__devise-1">{"FCFA"}</p>
            </div>
            <div className="etatproto__pastille-accepte-1">
              <p className="etatproto__libelle-3">{"Accepté"}</p>
            </div>
          </button>
          <button className="etatproto__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatproto__libelle-4">{"Documents"}</p>
            <div className="etatproto__motif-feuilles-1">
              <div className="etatproto__feuille-1" />
              <div className="etatproto__feuille-2" />
              <div className="etatproto__feuille-3" />
            </div>
            <p className="etatproto__resume-1">{"4 fichiers à consulter"}</p>
          </button>
        </div>
        <button className="etatproto__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatproto__libelle-5">{"Historique"}</p>
          <div className="etatproto__ligne-maquettes-mobiles-envo-1">
            <img className="etatproto__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatproto__texte-1">
              <p className="etatproto__titre-2">{"Maquettes mobiles envoyées"}</p>
              <p className="etatproto__date-1">{"Hier, 16 h 20"}</p>
            </div>
          </div>
          <div className="etatproto__ligne-devis-accepte-1">
            <img className="etatproto__point-2" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatproto__texte-2">
              <p className="etatproto__titre-3">{"Devis accepté"}</p>
              <p className="etatproto__date-2">{"3 décembre"}</p>
            </div>
          </div>
          <div className="etatproto__ligne-demande-recue-1">
            <img className="etatproto__point-3" src={svgf6b212fb} alt="" aria-hidden="true" />
            <div className="etatproto__texte-3">
              <p className="etatproto__titre-4">{"Demande reçue"}</p>
              <p className="etatproto__date-3">{"1 décembre"}</p>
            </div>
          </div>
        </button>
        <button className="etatproto__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatproto__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatproto__fleche-1">
            <img className="etatproto__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
