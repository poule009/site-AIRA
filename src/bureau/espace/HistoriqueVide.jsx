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
import './HistoriqueVide.css'

export default function BureauEspHistoriqueVide() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauesphistoriquevide__racine">
        <div className="bureauesphistoriquevide__icone-aira-1">
          <div className="bureauesphistoriquevide__group-1">
            <img className="bureauesphistoriquevide__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauesphistoriquevide__group-2">
              <img className="bureauesphistoriquevide__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauesphistoriquevide__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauesphistoriquevide__aira-1">{"AIRA"}</span>
        <p className="bureauesphistoriquevide__offres-1">{"Offres"}</p>
        <p className="bureauesphistoriquevide__travaux-1">{"Travaux"}</p>
        <p className="bureauesphistoriquevide__a-propos-1">{"À propos"}</p>
        <p className="bureauesphistoriquevide__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauesphistoriquevide__cadre-1">
          <p className="bureauesphistoriquevide__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauesphistoriquevide__section-1-1">
          <h2 className="bureauesphistoriquevide__mon-historique-1">{"Mon historique."}</h2>
          <img className="bureauesphistoriquevide__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <p className="bureauesphistoriquevide__ce-qui-s-est-passe-sur-vos-d-1">{"Ce qui s’est passé sur vos demandes."}</p>
        </div>
        <div className="bureauesphistoriquevide__section-2-1">
          <div className="bureauesphistoriquevide__cadre-2">
            <Link className="bureauesphistoriquevide__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <Link className="bureauesphistoriquevide__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <div className="bureauesphistoriquevide__cadre-3">
              <Link className="bureauesphistoriquevide__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            </div>
            <div className="bureauesphistoriquevide__zone-interactive-demandes-1" />
            <div className="bureauesphistoriquevide__zone-interactive-documents-1" />
          </div>
        </div>
        <div className="bureauesphistoriquevide__section-3-1">
          <div className="bureauesphistoriquevide__cadre-4">
            <div className="bureauesphistoriquevide__cadre-5">
              <h2 className="bureauesphistoriquevide__aucun-evenement-1">{"Aucun événement"}</h2>
              <p className="bureauesphistoriquevide__votre-historique-s-affichera-1">{"Votre historique s’affichera ici après votre première demande."}</p>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
