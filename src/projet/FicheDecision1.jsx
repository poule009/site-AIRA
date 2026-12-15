import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import { envoyerDemande } from '../devis/envoi.js'
import { useProjet } from './ProjetContext.jsx'
import FeuilleDiscuter1 from './FeuilleDiscuter1.jsx'
import FeuilleRefuser1 from './FeuilleRefuser1.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './FicheDecision1.css'

export default function FicheDecision1() {
  const navigate = useNavigate()
  const retour = () => navigate('/projet/decisions')
  const d = useProjet()
  const [feuille, setFeuille] = useState(null)
  const decider = (v) => { d.decider(1, v); navigate('/projet/decisions/point-2') }
  return (
    <main className="fichedecision1__racine">
      <div className="fichedecision1__barre-du-haut-1">
        <button className="fichedecision1__retour-1" type="button" onClick={retour}>
          <img className="fichedecision1__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="fichedecision1__retour-2">{"Mon projet"}</p>
        </button>
      </div>
      <div className="fichedecision1__contenu-1">
        <p className="fichedecision1__point-1-sur-2-bloquant-1">{"Point 1 sur 2 · Bloquant"}</p>
        <div className="fichedecision1__espace-1" aria-hidden="true" />
        <h2 className="fichedecision1__le-bouton-continuer-est-cach-1">{"Le bouton Continuer est caché."}</h2>
        <div className="fichedecision1__espace-2" aria-hidden="true" />
        <p className="fichedecision1__le-clavier-le-couvre-pendant-1">{"Le clavier le couvre pendant la saisie."}</p>
        <div className="fichedecision1__espace-3" aria-hidden="true" />
        <div className="fichedecision1__capture-de-l-ecran-1">
          <div className="fichedecision1__ecran-teste-1">
            <p className="fichedecision1__votre-nom-1">{"Votre nom"}</p>
            <div className="fichedecision1__rectangle-1" />
            <p className="fichedecision1__awa-diop-1">{"Awa Diop|"}</p>
            <div className="fichedecision1__rectangle-2" />
            <p className="fichedecision1__continuer-1">{"Continuer"}</p>
            <div className="fichedecision1__rectangle-3" />
            <div className="fichedecision1__rectangle-4" />
            <p className="fichedecision1__a-1">{"A"}</p>
            <div className="fichedecision1__rectangle-5" />
            <p className="fichedecision1__z-1">{"Z"}</p>
            <div className="fichedecision1__rectangle-6" />
            <p className="fichedecision1__e-1">{"E"}</p>
            <div className="fichedecision1__rectangle-7" />
            <p className="fichedecision1__r-1">{"R"}</p>
            <div className="fichedecision1__rectangle-8" />
            <p className="fichedecision1__t-1">{"T"}</p>
            <div className="fichedecision1__rectangle-9" />
            <p className="fichedecision1__y-1">{"Y"}</p>
            <div className="fichedecision1__rectangle-10" />
            <p className="fichedecision1__u-1">{"U"}</p>
            <div className="fichedecision1__rectangle-11" />
            <p className="fichedecision1__i-1">{"I"}</p>
            <div className="fichedecision1__rectangle-12" />
            <p className="fichedecision1__o-1">{"O"}</p>
            <div className="fichedecision1__rectangle-13" />
            <p className="fichedecision1__p-1">{"P"}</p>
            <div className="fichedecision1__rectangle-14" />
            <p className="fichedecision1__q-1">{"Q"}</p>
            <div className="fichedecision1__rectangle-15" />
            <p className="fichedecision1__s-1">{"S"}</p>
            <div className="fichedecision1__rectangle-16" />
            <p className="fichedecision1__d-1">{"D"}</p>
            <div className="fichedecision1__rectangle-17" />
            <p className="fichedecision1__f-1">{"F"}</p>
            <div className="fichedecision1__rectangle-18" />
            <p className="fichedecision1__g-1">{"G"}</p>
            <div className="fichedecision1__rectangle-19" />
            <p className="fichedecision1__h-1">{"H"}</p>
            <div className="fichedecision1__rectangle-20" />
            <p className="fichedecision1__j-1">{"J"}</p>
            <div className="fichedecision1__rectangle-21" />
            <p className="fichedecision1__k-1">{"K"}</p>
            <div className="fichedecision1__rectangle-22" />
            <p className="fichedecision1__l-1">{"L"}</p>
            <div className="fichedecision1__rectangle-23" />
            <p className="fichedecision1__m-1">{"M"}</p>
          </div>
        </div>
        <div className="fichedecision1__espace-4" aria-hidden="true" />
        <div className="fichedecision1__encart-recommandation-1">
          <p className="fichedecision1__notre-recommandation-1">{"Notre recommandation"}</p>
          <p className="fichedecision1__garder-le-bouton-visible-au--1">{"Garder le bouton visible au-dessus du clavier."}</p>
        </div>
        <div className="fichedecision1__espace-flexible-1" />
        <Bouton className="fichedecision1__bouton-1" contour onClick={() => decider('approuvé')}>{"Approuver"}</Bouton>
        <div className="fichedecision1__espace-5" aria-hidden="true" />
        <Bouton className="fichedecision1__bouton-2" contour onClick={() => setFeuille('discuter')}>{"Discuter"}</Bouton>
        <div className="fichedecision1__espace-6" aria-hidden="true" />
        <Bouton className="fichedecision1__bouton-3" contour onClick={() => decider('reporté')}>{"Reporter"}</Bouton>
        <div className="fichedecision1__espace-7" aria-hidden="true" />
        <Bouton className="fichedecision1__bouton-4" contour onClick={() => setFeuille('refuser')}>{"Ne pas appliquer"}</Bouton>
      </div>
      {feuille === 'discuter' && <FeuilleDiscuter1 onFermer={() => setFeuille(null)} onEnvoyer={(texte) => { envoyerDemande('decision-question', { point: 1, texte }); decider('à discuter') }} />}
      {feuille === 'refuser' && <FeuilleRefuser1 onFermer={() => setFeuille(null)} onConfirmer={() => decider('non appliqué')} />}
    </main>
  )
}
