import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import svg473ca896 from '../assets/svg/icone-473ca896.svg'
import svgcfddd3d1 from '../assets/svg/icone-cfddd3d1.svg'
import svgd4cad2c4 from '../assets/svg/icone-d4cad2c4.svg'
import svgf48346a2 from '../assets/svg/icone-f48346a2.svg'
import svgfd15aef1 from '../assets/svg/icone-fd15aef1.svg'
import './PointsADecider.css'
import { retourSur } from '../retour.js'

export default function PointsADecider() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="pointsadecider__racine">
      <div className="pointsadecider__barre-du-haut-1">
        <p className="pointsadecider__retour-1">{"Mon espace"}</p>
        <button className="pointsadecider__quitter-1" type="button" onClick={() => navigate("/")}>
          <p className="pointsadecider__quitter-2">{"Quitter"}</p>
        </button>
      </div>
      <div className="pointsadecider__contenu-1">
        <h2 className="pointsadecider__mon-projet-1">{"Mon projet."}</h2>
        <div className="pointsadecider__espace-1" aria-hidden="true" />
        <div className="pointsadecider__action-attendue-1">
          <div className="pointsadecider__badge-1">
            <p className="pointsadecider__a-vous-de-repondre-1">{"À vous de répondre"}</p>
          </div>
          <h3 className="pointsadecider__2-points-a-decider-1">{"2 points à décider."}</h3>
          <p className="pointsadecider__apres-des-tests-1">{"Après des tests."}</p>
          <Bouton className="pointsadecider__bouton-1" onClick={() => navigate('/projet/decisions/point-1')}>{"Voir le premier point"}</Bouton>
        </div>
        <div className="pointsadecider__espace-2" aria-hidden="true" />
        <p className="pointsadecider__les-etapes-1">{"Les étapes"}</p>
        <div className="pointsadecider__espace-3" aria-hidden="true" />
        <div className="pointsadecider__etapes-1">
          <div className="pointsadecider__etape-de-suivi-1">
            <img className="pointsadecider__icone-1" src={svgd4cad2c4} alt="" aria-hidden="true" />
            <p className="pointsadecider__etape-1">{"Demande envoyée"}</p>
          </div>
          <div className="pointsadecider__etape-de-suivi-2">
            <img className="pointsadecider__icone-2" src={svgf48346a2} alt="" aria-hidden="true" />
            <p className="pointsadecider__etape-2">{"Prix confirmé"}</p>
          </div>
          <div className="pointsadecider__etape-de-suivi-3">
            <img className="pointsadecider__icone-3" src={svgfd15aef1} alt="" aria-hidden="true" />
            <p className="pointsadecider__etape-3">{"Votre accord"}</p>
          </div>
          <div className="pointsadecider__etape-de-suivi-4">
            <img className="pointsadecider__icone-4" src={svgcfddd3d1} alt="" aria-hidden="true" />
            <p className="pointsadecider__etape-4">{"Maquettes"}</p>
          </div>
          <div className="pointsadecider__etape-de-suivi-5">
            <img className="pointsadecider__icone-5" src={svg473ca896} alt="" aria-hidden="true" />
            <p className="pointsadecider__etape-5">{"Livraison"}</p>
          </div>
        </div>
        <div className="pointsadecider__espace-flexible-1" />
        <div className="pointsadecider__ecrire-au-designer-sur-whats-1">
          <p className="pointsadecider__ecrire-au-designer-sur-whats-2">{"Écrire au designer sur WhatsApp"}</p>
        </div>
      </div>
    </main>
  )
}
