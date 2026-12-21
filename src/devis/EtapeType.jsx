import { useNavigate } from 'react-router-dom'
import BarreHaut from './BarreHaut.jsx'
import CarteChoix from './CarteChoix.jsx'
import svg310047dc from '../assets/svg/vague-310047dc.svg'
import './EtapeType.css'
import { retourSur } from '../retour.js'

export default function EtapeType() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  const aide = () => navigate('/aide')
  const choisir = (k) => navigate(k === 'amelioration' ? '/devis/amelioration' : `/devis/${k}`)
  return (
    <main className="etapetype__racine">
      <BarreHaut className="etapetype__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="etapetype__progression-1">
        <img className="etapetype__vague-1" src={svg310047dc} alt="" aria-hidden="true" />
        <p className="etapetype__etape-1">{"Étape 1 sur 4"}</p>
      </div>
      <div className="etapetype__contenu-1">
        <h2 className="etapetype__que-voulez-vous-1">{"Que voulez-vous ?"}</h2>
        <div className="etapetype__espace-1" aria-hidden="true" />
        <div className="etapetype__bloc-1">
          <CarteChoix className="etapetype__carte-choix-1" titre="Un site" detail="Des pages à visiter." onClick={() => choisir("site")} />
          <CarteChoix className="etapetype__carte-choix-2" titre="Une application" detail="Des écrans sur téléphone." onClick={() => choisir("application")} />
          <CarteChoix className="etapetype__carte-choix-3" titre="Améliorer un produit" detail="Votre site ou application existe déjà." onClick={() => choisir("amelioration")} />
        </div>
      </div>
    </main>
  )
}
