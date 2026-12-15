import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { useState } from 'react'
import FeuillePartager from './FeuillePartager.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './BilanAudit.css'

export default function BilanAudit() {
  const navigate = useNavigate()
  const retour = () => navigate('/mon-espace')
  const [feuille, setFeuille] = useState(false)
  return (
    <main className="bilanaudit__racine">
      <div className="bilanaudit__barre-du-haut-1">
        <button className="bilanaudit__retour-1" type="button" onClick={retour}>
          <img className="bilanaudit__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="bilanaudit__retour-2">{"Mon projet"}</p>
        </button>
      </div>
      <div className="bilanaudit__contenu-1">
        <h2 className="bilanaudit__votre-bilan-1">{"Votre bilan."}</h2>
        <div className="bilanaudit__espace-1" aria-hidden="true" />
        <p className="bilanaudit__apres-la-correction-1">{"Après la correction."}</p>
        <div className="bilanaudit__espace-2" aria-hidden="true" />
        <div className="bilanaudit__resultats-1">
          <div className="bilanaudit__ligne-1">
            <p className="bilanaudit__resolus-1">{"Résolus"}</p>
            <p className="bilanaudit__1-1">{"1"}</p>
          </div>
          <div className="bilanaudit__ligne-2">
            <p className="bilanaudit__reportes-1">{"Reportés"}</p>
            <p className="bilanaudit__1-2">{"1"}</p>
          </div>
          <div className="bilanaudit__ligne-3">
            <p className="bilanaudit__non-appliques-1">{"Non appliqués"}</p>
            <p className="bilanaudit__0-1">{"0"}</p>
          </div>
          <div className="bilanaudit__ligne-4">
            <p className="bilanaudit__encore-ouverts-1">{"Encore ouverts"}</p>
            <p className="bilanaudit__0-2">{"0"}</p>
          </div>
        </div>
        <div className="bilanaudit__espace-3" aria-hidden="true" />
        <p className="bilanaudit__ce-qu-il-reste-a-faire-1">{"Ce qu’il reste à faire"}</p>
        <div className="bilanaudit__espace-4" aria-hidden="true" />
        <p className="bilanaudit__revoir-le-point-reporte-la-d-1">{"Revoir le point reporté : la date choisie."}</p>
        <div className="bilanaudit__espace-flexible-1" />
        <Bouton className="bilanaudit__bouton-1" onClick={() => navigate('/mon-espace')}>{"Retour à mon projet"}</Bouton>
        <div className="bilanaudit__espace-5" aria-hidden="true" />
        <button className="bilanaudit__partager-le-bilan-1" type="button" onClick={() => setFeuille(true)}>
          <p className="bilanaudit__partager-le-bilan-2">{"Partager le bilan"}</p>
        </button>
      </div>
      {feuille && <FeuillePartager onFermer={() => setFeuille(false)} />}
    </main>
  )
}
