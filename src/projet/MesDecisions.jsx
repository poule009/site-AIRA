import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { ecrire } from '../stockage.js'
import { envoyerDemande } from '../devis/envoi.js'
import { useProjet } from './ProjetContext.jsx'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './MesDecisions.css'

export default function MesDecisions() {
  const navigate = useNavigate()
  const retour = () => navigate('/projet/decisions/point-2')
  const d = useProjet()
  const envoyer = () => { envoyerDemande('decisions', d.decisions); ecrire('projet', 'decisions'); navigate('/projet/decisions/envoyees') }
  return (
    <main className="mesdecisions__racine">
      <div className="mesdecisions__barre-du-haut-1">
        <button className="mesdecisions__retour-1" type="button" onClick={retour}>
          <img className="mesdecisions__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="mesdecisions__retour-2">{"Mon projet"}</p>
        </button>
      </div>
      <div className="mesdecisions__contenu-1">
        <h2 className="mesdecisions__mes-decisions-1">{"Mes décisions."}</h2>
        <div className="mesdecisions__espace-1" aria-hidden="true" />
        <div className="mesdecisions__espace-2" aria-hidden="true" />
        <div className="mesdecisions__decision-1">
          <p className="mesdecisions__le-bouton-continuer-est-cach-1">{"Le bouton Continuer est caché."}</p>
          <p className="mesdecisions__decision-approuve-1">{"Décision\u00a0: " + d.libelle(1)}</p>
          <button className="mesdecisions__modif-1-1" type="button" onClick={() => navigate("/projet/decisions/point-1")}>
            <p className="mesdecisions__modifier-1">{"Modifier"}</p>
          </button>
        </div>
        <div className="mesdecisions__espace-3" aria-hidden="true" />
        <div className="mesdecisions__decision-2">
          <p className="mesdecisions__la-date-choisie-se-voit-mal-1">{"La date choisie se voit mal."}</p>
          <p className="mesdecisions__decision-reporte-1">{"Décision\u00a0: " + d.libelle(2)}</p>
          <button className="mesdecisions__modif-2-1" type="button" onClick={() => navigate("/projet/decisions/point-2")}>
            <p className="mesdecisions__modifier-2">{"Modifier"}</p>
          </button>
        </div>
        <div className="mesdecisions__espace-4" aria-hidden="true" />
        <div className="mesdecisions__espace-flexible-1" />
        <p className="mesdecisions__apres-l-envoi-un-changement--1">{"Après l’envoi, un changement devient une nouvelle demande."}</p>
        <div className="mesdecisions__espace-5" aria-hidden="true" />
        <Bouton className="mesdecisions__bouton-1" onClick={() => envoyer()}>{"Envoyer mes décisions"}</Bouton>
      </div>
    </main>
  )
}
