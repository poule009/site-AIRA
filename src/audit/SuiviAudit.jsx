import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import HeaderAudit from './HeaderAudit.jsx'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './SuiviAudit.css'
import { retourSur } from '../retour.js'

export default function SuiviAudit({ onMenu }) {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="suiviaudit__racine">
      <HeaderAudit onRetour={undefined} onMenu={onMenu} />
      <div className="suiviaudit__suivi-1">
        <div className="suiviaudit__section-1">
          <p className="suiviaudit__mon-espace-1">{"Mon espace"}</p>
          <div className="suiviaudit__espace-1" aria-hidden="true" />
          <h2 className="suiviaudit__acompte-recu-1">{"Acompte reçu."}</h2>
          <img className="suiviaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
          <div className="suiviaudit__espace-2" aria-hidden="true" />
          <p className="suiviaudit__nous-avons-bien-recu-vos-100-1">{"Nous avons bien reçu vos 100 000 FCFA."}</p>
        </div>
        <div className="suiviaudit__vague-de-section-1">
          <img className="suiviaudit__vector-1" src={svg3d1e9c81} alt="" aria-hidden="true" />
        </div>
        <div className="suiviaudit__section-2">
          <h2 className="suiviaudit__ou-en-est-on-1">{"Où en est-on ?"}</h2>
          <div className="suiviaudit__espace-3" aria-hidden="true" />
          <div className="suiviaudit__etapes-1">
            <div className="suiviaudit__etape-1-1">
              <div className="suiviaudit__repere-1">
                <div className="suiviaudit__pastille-1">
                  <p className="suiviaudit__1-1">{"1"}</p>
                </div>
                <div className="suiviaudit__rectangle-1" />
              </div>
              <div className="suiviaudit__texte-1">
                <p className="suiviaudit__acompte-recu-2">{"Acompte reçu"}</p>
                <p className="suiviaudit__en-cours-la-premiere-moitie--1">{"En cours. La première moitié est payée."}</p>
              </div>
            </div>
            <div className="suiviaudit__etape-2-1">
              <div className="suiviaudit__repere-2">
                <div className="suiviaudit__pastille-2">
                  <p className="suiviaudit__2-1">{"2"}</p>
                </div>
                <div className="suiviaudit__rectangle-2" />
              </div>
              <div className="suiviaudit__texte-2">
                <p className="suiviaudit__analyse-1">{"Analyse"}</p>
                <p className="suiviaudit__nous-verifions-la-tache-choi-1">{"Nous vérifions la tâche choisie."}</p>
              </div>
            </div>
            <div className="suiviaudit__etape-3-1">
              <div className="suiviaudit__repere-3">
                <div className="suiviaudit__pastille-3">
                  <p className="suiviaudit__3-1">{"3"}</p>
                </div>
              </div>
              <div className="suiviaudit__texte-3">
                <p className="suiviaudit__rapport-pret-1">{"Rapport prêt"}</p>
                <p className="suiviaudit__le-solde-ouvre-le-rapport-en-1">{"Le solde ouvre le rapport en entier."}</p>
              </div>
            </div>
          </div>
          <div className="suiviaudit__espace-4" aria-hidden="true" />
          <p className="suiviaudit__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés"}</p>
          <div className="suiviaudit__espace-5" aria-hidden="true" />
          <p className="suiviaudit__a-partir-de-votre-accord-de--1">{"Délais comptés à partir de votre accord, de la première moitié payée et des accès donnés."}</p>
          <div className="suiviaudit__espace-6" aria-hidden="true" />
          <button className="suiviaudit__simulation-1" type="button" onClick={() => navigate("/audit/solde")}>
            <p className="suiviaudit__test-etape-suivante-1">{"Simulation : étape suivante"}</p>
          </button>
        </div>
      </div>
    </main>
  )
}
