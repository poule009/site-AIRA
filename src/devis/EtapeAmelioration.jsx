import { useNavigate } from 'react-router-dom'
import BarreHaut from './BarreHaut.jsx'
import CarteChoix from './CarteChoix.jsx'
import svg310047dc from '../assets/svg/vague-310047dc.svg'
import './EtapeAmelioration.css'

export default function EtapeAmelioration() {
  const navigate = useNavigate()
  const retour = () => navigate('/devis')
  const aide = () => navigate('/aide')
  const choisir = (k) => navigate(k === 'audit' ? '/audit' : '/devis/amelioration/type')
  return (
    <main className="etapeamelioration__racine">
      <BarreHaut className="etapeamelioration__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="etapeamelioration__progression-1">
        <img className="etapeamelioration__vague-1" src={svg310047dc} alt="" aria-hidden="true" />
        <p className="etapeamelioration__etape-1">{"Étape 1 sur 4"}</p>
      </div>
      <div className="etapeamelioration__contenu-1">
        <h2 className="etapeamelioration__savez-vous-ce-qu-il-faut-cha-1">{"Savez-vous ce qu’il faut changer ?"}</h2>
        <div className="etapeamelioration__espace-1" aria-hidden="true" />
        <div className="etapeamelioration__bloc-1">
          <CarteChoix className="etapeamelioration__carte-choix-1" titre="Non, pas encore" detail="Nous cherchons ce qui bloque." onClick={() => choisir("audit")} />
          <CarteChoix className="etapeamelioration__carte-choix-2" titre="Oui, je sais" detail="Je veux refaire ou ajouter des écrans." onClick={() => choisir("type")} />
        </div>
      </div>
    </main>
  )
}
