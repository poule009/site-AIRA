import Bouton from '../devis/Bouton.jsx'
import svg4476b621 from '../assets/svg/frame-4476b621.svg'
import svgb0416ad1 from '../assets/svg/point-b0416ad1.svg'
import svge432c9b7 from '../assets/svg/trait-manuscrit-e432c9b7.svg'
import './EtatVide.css'

export default function EtatVide({ ouvrir, agir }) {
  return (
    <main className="etatvide__racine">
      <div className="etatvide__titre-1">
        <h2 className="etatvide__titre-de-page-1">{"Mon espace."}</h2>
        <img className="etatvide__trait-manuscrit-1" src={svge432c9b7} alt="" aria-hidden="true" />
      </div>
      <div className="etatvide__zone-bento-1">
        <div className="etatvide__tuile-projet-1">
          <p className="etatvide__libelle-1">{"Votre projet"}</p>
          <h3 className="etatvide__titre-de-tuile-1">{"Votre projet commence ici."}</h3>
          <p className="etatvide__message-1">{"Dites-nous ce qui bloque. Nous vous répondons avec un devis."}</p>
          <Bouton className="etatvide__bouton-donner-mon-retour-1" onClick={() => agir("Démarrer mon projet")}>{"Démarrer mon projet"}</Bouton>
        </div>
        <div className="etatvide__rangee-1">
          <button className="etatvide__tuile-devis-1" type="button" onClick={() => ouvrir("devis")}>
            <p className="etatvide__libelle-2">{"Mon devis"}</p>
            <div className="etatvide__montant-1">
              <h3 className="etatvide__montant-2">{"Pas encore de devis"}</h3>
              <p className="etatvide__devise-1">{"Calculez votre prix en 2 minutes."}</p>
            </div>
            <div className="etatvide__pastille-accepte-1">
              <p className="etatvide__libelle-3">{"Calculer"}</p>
            </div>
          </button>
          <button className="etatvide__tuile-documents-1" type="button" onClick={() => ouvrir("documents")}>
            <p className="etatvide__libelle-4">{"Documents"}</p>
            <div className="etatvide__motif-feuilles-1">
              <div className="etatvide__feuille-1" />
              <div className="etatvide__feuille-2" />
              <div className="etatvide__feuille-3" />
            </div>
            <p className="etatvide__resume-1">{"Rien à lire. Vos fichiers arriveront ici dès la première maquette."}</p>
          </button>
        </div>
        <button className="etatvide__tuile-historique-1" type="button" onClick={() => ouvrir("historique")}>
          <p className="etatvide__libelle-5">{"Historique"}</p>
          <div className="etatvide__ligne-maquettes-mobiles-envo-1">
            <img className="etatvide__point-1" src={svgb0416ad1} alt="" aria-hidden="true" />
            <div className="etatvide__texte-1">
              <p className="etatvide__titre-2">{"Chaque étape de votre projet s’écrira ici."}</p>
              <p className="etatvide__date-1">{"Dès votre première demande"}</p>
            </div>
          </div>
        </button>
        <button className="etatvide__tuile-aide-1" type="button" onClick={() => ouvrir("aide")}>
          <p className="etatvide__message-2">{"Une question ? Écrivez-nous sur WhatsApp."}</p>
          <div className="etatvide__fleche-1">
            <img className="etatvide__frame-1" src={svg4476b621} alt="" aria-hidden="true" />
          </div>
        </button>
      </div>
    </main>
  )
}
