import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'
import { useProjet } from './ProjetContext.jsx'
import FeuilleDiscuter2 from './FeuilleDiscuter2.jsx'
import FeuilleRefuser2 from './FeuilleRefuser2.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './FicheDecision2.css'

export default function FicheDecision2() {
  const navigate = useNavigate()
  const retour = () => navigate('/projet/decisions')
  const d = useProjet()
  const [feuille, setFeuille] = useState(null)
  const decider = (v) => { d.decider(2, v); navigate('/projet/decisions/recapitulatif') }
  return (
    <main className="fichedecision2__racine">
      <div className="fichedecision2__barre-du-haut-1">
        <button className="fichedecision2__retour-1" type="button" onClick={retour}>
          <img className="fichedecision2__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="fichedecision2__retour-2">{"Mon projet"}</p>
        </button>
      </div>
      <div className="fichedecision2__contenu-1">
        <p className="fichedecision2__point-2-sur-2-important-1">{"Point 2 sur 2 · Important"}</p>
        <div className="fichedecision2__espace-1" aria-hidden="true" />
        <h2 className="fichedecision2__la-date-choisie-se-voit-mal-1">{"La date choisie se voit mal."}</h2>
        <div className="fichedecision2__espace-2" aria-hidden="true" />
        <p className="fichedecision2__on-la-distingue-peu-des-autr-1">{"On la distingue peu des autres dates."}</p>
        <div className="fichedecision2__espace-3" aria-hidden="true" />
        <div className="fichedecision2__capture-de-l-ecran-1">
          <div className="fichedecision2__ecran-teste-1">
            <p className="fichedecision2__choisir-une-date-1">{"Choisir une date"}</p>
            <div className="fichedecision2__rectangle-1" />
            <p className="fichedecision2__lun-1">{"Lun"}</p>
            <p className="fichedecision2__14-1">{"14"}</p>
            <div className="fichedecision2__rectangle-2" />
            <p className="fichedecision2__mar-1">{"Mar"}</p>
            <p className="fichedecision2__15-1">{"15"}</p>
            <div className="fichedecision2__rectangle-3" />
            <p className="fichedecision2__mer-1">{"Mer"}</p>
            <p className="fichedecision2__16-1">{"16"}</p>
            <div className="fichedecision2__rectangle-4" />
            <p className="fichedecision2__jeu-1">{"Jeu"}</p>
            <p className="fichedecision2__17-1">{"17"}</p>
            <div className="fichedecision2__rectangle-5" />
          </div>
        </div>
        <div className="fichedecision2__espace-4" aria-hidden="true" />
        <div className="fichedecision2__encart-recommandation-1">
          <p className="fichedecision2__notre-recommandation-1">{"Notre recommandation"}</p>
          <p className="fichedecision2__marquer-la-date-choisie-avec-1">{"Marquer la date choisie avec un fond plus foncé."}</p>
        </div>
        <div className="fichedecision2__espace-flexible-1" />
        <Bouton className="fichedecision2__bouton-1" contour onClick={() => decider('approuvé')}>{"Approuver"}</Bouton>
        <div className="fichedecision2__espace-5" aria-hidden="true" />
        <Bouton className="fichedecision2__bouton-2" contour onClick={() => setFeuille('discuter')}>{"Discuter"}</Bouton>
        <div className="fichedecision2__espace-6" aria-hidden="true" />
        <Bouton className="fichedecision2__bouton-3" contour onClick={() => decider('reporté')}>{"Reporter"}</Bouton>
        <div className="fichedecision2__espace-7" aria-hidden="true" />
        <Bouton className="fichedecision2__bouton-4" contour onClick={() => setFeuille('refuser')}>{"Ne pas appliquer"}</Bouton>
      </div>
      {feuille === 'discuter' && <FeuilleDiscuter2 onFermer={() => setFeuille(null)} onEnvoyer={(texte) => { envoyerDemande('decision-question', { point: 2, texte }); decider('à discuter') }} />}
      {feuille === 'refuser' && <FeuilleRefuser2 onFermer={() => setFeuille(null)} onConfirmer={() => decider('non appliqué')} />}
    </main>
  )
}
