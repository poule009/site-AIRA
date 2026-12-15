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
import './DemAucune.css'

export default function BureauEspDemAucune() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdemaucune__racine">
        <div className="bureauespdemaucune__icone-aira-1">
          <div className="bureauespdemaucune__group-1">
            <img className="bureauespdemaucune__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdemaucune__group-2">
              <img className="bureauespdemaucune__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdemaucune__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdemaucune__aira-1">{"AIRA"}</span>
        <p className="bureauespdemaucune__offres-1">{"Offres"}</p>
        <p className="bureauespdemaucune__travaux-1">{"Travaux"}</p>
        <p className="bureauespdemaucune__a-propos-1">{"À propos"}</p>
        <p className="bureauespdemaucune__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdemaucune__cadre-1">
          <p className="bureauespdemaucune__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdemaucune__section-1-1">
          <h2 className="bureauespdemaucune__mes-demandes-1">{"Mes demandes."}</h2>
          <img className="bureauespdemaucune__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <Link className="bureauespdemaucune__cadre-2" to="/devis">
            <span className="bureauespdemaucune__nouvelle-demande-1">{"Nouvelle demande"}</span>
          </Link>
        </div>
        <div className="bureauespdemaucune__section-2-1">
          <div className="bureauespdemaucune__cadre-3">
            <div className="bureauespdemaucune__cadre-4">
              <Link className="bureauespdemaucune__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            </div>
            <Link className="bureauespdemaucune__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespdemaucune__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespdemaucune__zone-interactive-documents-1" />
            <div className="bureauespdemaucune__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespdemaucune__section-3-1">
          <div className="bureauespdemaucune__cadre-5">
            <div className="bureauespdemaucune__cadre-6">
              <h2 className="bureauespdemaucune__aucune-demande-pour-le-momen-1">{"Aucune demande pour le moment."}</h2>
              <p className="bureauespdemaucune__demandez-un-devis-le-prix-s--1">{"Demandez un devis : le prix s’affiche avant que vous laissiez vos coordonnées."}</p>
              <Link className="bureauespdemaucune__cadre-7" to="/devis">
                <span className="bureauespdemaucune__demander-un-devis-1">{"Demander un devis"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
