import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgaaad481c from '../../assets/svg/trace-aaad481c.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './DcPoints.css'

export default function BureauEspDcPoints() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdcpoints__racine">
        <div className="bureauespdcpoints__icone-aira-1">
          <div className="bureauespdcpoints__group-1">
            <img className="bureauespdcpoints__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdcpoints__group-2">
              <img className="bureauespdcpoints__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdcpoints__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdcpoints__aira-1">{"AIRA"}</span>
        <p className="bureauespdcpoints__offres-1">{"Offres"}</p>
        <p className="bureauespdcpoints__travaux-1">{"Travaux"}</p>
        <p className="bureauespdcpoints__a-propos-1">{"À propos"}</p>
        <p className="bureauespdcpoints__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdcpoints__cadre-1">
          <p className="bureauespdcpoints__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdcpoints__section-1-1">
          <Link className="bureauespdcpoints__mon-espace-2" to="/mon-espace">{"‹ Mon espace"}</Link>
        </div>
        <div className="bureauespdcpoints__section-2-1">
          <h2 className="bureauespdcpoints__mon-projet-1">{"Mon projet."}</h2>
          <img className="bureauespdcpoints__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdcpoints__section-3-1">
          <div className="bureauespdcpoints__cadre-2">
            <div className="bureauespdcpoints__cadre-3">
              <div className="bureauespdcpoints__cadre-4">
                <p className="bureauespdcpoints__a-vous-de-repondre-1">{"À vous de répondre"}</p>
              </div>
              <h2 className="bureauespdcpoints__2-points-a-decider-1">{"2 points à décider."}</h2>
              <p className="bureauespdcpoints__apres-des-tests-1">{"Après des tests."}</p>
              <Link className="bureauespdcpoints__cadre-5" to="/mon-espace/decisions/point-1">
                <span className="bureauespdcpoints__voir-le-premier-point-1">{"Voir le premier point"}</span>
              </Link>
            </div>
            <div className="bureauespdcpoints__cadre-6">
              <h2 className="bureauespdcpoints__les-etapes-1">{"Les étapes"}</h2>
              <div className="bureauespdcpoints__cadre-7" />
              <div className="bureauespdcpoints__cadre-8" />
              <div className="bureauespdcpoints__cadre-9" />
              <div className="bureauespdcpoints__cadre-10" />
              <div className="bureauespdcpoints__cadre-11" />
              <div className="bureauespdcpoints__cadre-12" />
              <div className="bureauespdcpoints__cadre-13">
                <div className="bureauespdcpoints__cadre-14" />
              </div>
              <div className="bureauespdcpoints__cadre-15" />
              <div className="bureauespdcpoints__cadre-16" />
              <p className="bureauespdcpoints__demande-envoyee-1">{"DEMANDE ENVOYÉE"}</p>
              <p className="bureauespdcpoints__prix-confirme-1">{"PRIX CONFIRMÉ"}</p>
              <p className="bureauespdcpoints__votre-accord-1">{"VOTRE ACCORD"}</p>
              <p className="bureauespdcpoints__maquettes-1">{"MAQUETTES"}</p>
              <p className="bureauespdcpoints__livraison-1">{"LIVRAISON"}</p>
            </div>
            <div className="bureauespdcpoints__cadre-17">
              <Link className="bureauespdcpoints__ecrire-au-designer-sur-whats-1" to="/aide">{"Écrire au designer sur WhatsApp"}</Link>
              <div className="bureauespdcpoints__cadre-18">
                <p className="bureauespdcpoints__x-1">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
