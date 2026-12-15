import Bouton from '../devis/Bouton.jsx'
import './FenetreAucuneDemande.css'

export default function FenetreAucuneDemande({ onFermer, agir }) {
  const titre = "Aucune demande pour l’instant."
  return (
    <div className="fenetreaucunedemande__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <div className="fenetreaucunedemande__voile-1" />
        <div className="fenetreaucunedemande__fenetre-1">
          <div className="fenetreaucunedemande__poignee-1" />
          <h3 className="fenetreaucunedemande__aucune-demande-pour-l-instan-1">{"Aucune demande pour l’instant."}</h3>
          <p className="fenetreaucunedemande__des-que-vous-demandez-un-dev-1">{"Dès que vous demandez un devis, il apparaîtra ici avec son état et ses documents."}</p>
          <Bouton className="fenetreaucunedemande__bouton-1" onClick={() => agir("Demander un devis")}>{"Demander un devis"}</Bouton>
        </div>
    </div>
  )
}
