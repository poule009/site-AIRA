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
import './DemTerminees.css'

export default function BureauEspDemTerminees() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdemterminees__racine">
        <div className="bureauespdemterminees__icone-aira-1">
          <div className="bureauespdemterminees__group-1">
            <img className="bureauespdemterminees__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdemterminees__group-2">
              <img className="bureauespdemterminees__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdemterminees__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdemterminees__aira-1">{"AIRA"}</span>
        <p className="bureauespdemterminees__offres-1">{"Offres"}</p>
        <p className="bureauespdemterminees__travaux-1">{"Travaux"}</p>
        <p className="bureauespdemterminees__a-propos-1">{"À propos"}</p>
        <p className="bureauespdemterminees__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdemterminees__cadre-1">
          <p className="bureauespdemterminees__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdemterminees__section-1-1">
          <h2 className="bureauespdemterminees__mes-demandes-1">{"Mes demandes."}</h2>
          <img className="bureauespdemterminees__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <Link className="bureauespdemterminees__cadre-2" to="/devis">
            <span className="bureauespdemterminees__nouvelle-demande-1">{"Nouvelle demande"}</span>
          </Link>
        </div>
        <div className="bureauespdemterminees__section-2-1">
          <div className="bureauespdemterminees__cadre-3">
            <div className="bureauespdemterminees__cadre-4">
              <Link className="bureauespdemterminees__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            </div>
            <Link className="bureauespdemterminees__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespdemterminees__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespdemterminees__zone-interactive-documents-1" />
            <div className="bureauespdemterminees__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespdemterminees__section-3-1">
          <div className="bureauespdemterminees__cadre-5">
            <div className="bureauespdemterminees__cadre-6">
              <Link className="bureauespdemterminees__toutes-1" to="/mon-espace/demandes">{"Toutes"}</Link>
            </div>
            <div className="bureauespdemterminees__cadre-7">
              <Link className="bureauespdemterminees__a-vous-1" to="/mon-espace/demandes/a-vous">{"À vous"}</Link>
            </div>
            <div className="bureauespdemterminees__cadre-8">
              <Link className="bureauespdemterminees__chez-nous-1" to="/mon-espace/demandes/chez-nous">{"Chez nous"}</Link>
            </div>
            <div className="bureauespdemterminees__cadre-9">
              <Link className="bureauespdemterminees__terminees-1" to="/mon-espace/demandes/terminees">{"Terminées"}</Link>
            </div>
            <div className="bureauespdemterminees__cadre-10">
              <Link className="bureauespdemterminees__terminees-2" to="/mon-espace/demandes/terminees">{"Terminées"}</Link>
              <div className="bureauespdemterminees__cadre-11">
                <p className="bureauespdemterminees__audit-ux-express-1">{"Audit UX express"}</p>
                <p className="bureauespdemterminees__site-de-reservation-1">{"Site de réservation"}</p>
                <div className="bureauespdemterminees__cadre-12">
                  <p className="bureauespdemterminees__rapport-ouvert-1">{"Rapport ouvert"}</p>
                </div>
                <div className="bureauespdemterminees__cadre-13">
                  <p className="bureauespdemterminees__x-1">{"›"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
