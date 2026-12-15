import { useNavigate } from 'react-router-dom'
import BarreHaut from './BarreHaut.jsx'
import CarteChoix from './CarteChoix.jsx'
import svg310047dc from '../assets/svg/vague-310047dc.svg'
import './EtapeTypeAmelioration.css'

export default function EtapeTypeAmelioration() {
  const navigate = useNavigate()
  const retour = () => navigate('/devis/amelioration')
  const aide = () => navigate('/aide')
  const choisir = (k) => navigate(`/devis/${k}`)
  return (
    <main className="etapetypeamelioration__racine">
      <BarreHaut className="etapetypeamelioration__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="etapetypeamelioration__progression-1">
        <img className="etapetypeamelioration__vague-1" src={svg310047dc} alt="" aria-hidden="true" />
        <p className="etapetypeamelioration__etape-1">{"Étape 1 sur 4"}</p>
      </div>
      <div className="etapetypeamelioration__contenu-1">
        <h2 className="etapetypeamelioration__un-site-ou-une-application-1">{"Un site ou une application ?"}</h2>
        <div className="etapetypeamelioration__espace-1" aria-hidden="true" />
        <div className="etapetypeamelioration__bloc-1">
          <CarteChoix className="etapetypeamelioration__carte-choix-1" titre="Un site" detail="Des pages à visiter." onClick={() => choisir("site")} />
          <CarteChoix className="etapetypeamelioration__carte-choix-2" titre="Une application" detail="Des écrans sur téléphone." onClick={() => choisir("application")} />
        </div>
        <div className="etapetypeamelioration__espace-2" aria-hidden="true" />
        <p className="etapetypeamelioration__regle-de-prix-1">{"Un écran entièrement refait coûte le même prix qu’un nouvel écran."}</p>
      </div>
    </main>
  )
}
