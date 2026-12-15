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
import './Historique.css'

export default function BureauEspHistorique() {
  return (
    <Bureau hauteur={1092}>
      <div className="bureauesphistorique__racine">
        <div className="bureauesphistorique__icone-aira-1">
          <div className="bureauesphistorique__group-1">
            <img className="bureauesphistorique__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauesphistorique__group-2">
              <img className="bureauesphistorique__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauesphistorique__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauesphistorique__aira-1">{"AIRA"}</span>
        <p className="bureauesphistorique__offres-1">{"Offres"}</p>
        <p className="bureauesphistorique__travaux-1">{"Travaux"}</p>
        <p className="bureauesphistorique__a-propos-1">{"À propos"}</p>
        <p className="bureauesphistorique__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauesphistorique__cadre-1">
          <p className="bureauesphistorique__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauesphistorique__section-1-1">
          <h2 className="bureauesphistorique__mon-historique-1">{"Mon historique."}</h2>
          <img className="bureauesphistorique__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <p className="bureauesphistorique__ce-qui-s-est-passe-sur-vos-d-1">{"Ce qui s’est passé sur vos demandes."}</p>
        </div>
        <div className="bureauesphistorique__section-2-1">
          <div className="bureauesphistorique__cadre-2">
            <Link className="bureauesphistorique__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <Link className="bureauesphistorique__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <div className="bureauesphistorique__cadre-3">
              <Link className="bureauesphistorique__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            </div>
            <div className="bureauesphistorique__zone-interactive-demandes-1" />
            <div className="bureauesphistorique__zone-interactive-documents-1" />
          </div>
        </div>
        <div className="bureauesphistorique__section-3-1">
          <div className="bureauesphistorique__cadre-4">
            <div className="bureauesphistorique__cadre-5">
              <h2 className="bureauesphistorique__recemment-1">{"Récemment"}</h2>
              <div className="bureauesphistorique__cadre-6" />
              <p className="bureauesphistorique__devis-pret-1">{"Devis prêt"}</p>
              <p className="bureauesphistorique__maquettes-d-application-5-ec-1">{"Maquettes d’application · 5 écrans, version mobile"}</p>
              <div className="bureauesphistorique__cadre-7" />
              <p className="bureauesphistorique__prototype-pret-1">{"Prototype prêt"}</p>
              <p className="bureauesphistorique__maquettes-de-site-6-ecrans-v-1">{"Maquettes de site · 6 écrans, version mobile"}</p>
              <div className="bureauesphistorique__cadre-8" />
              <p className="bureauesphistorique__devis-accepte-1">{"Devis accepté"}</p>
              <p className="bureauesphistorique__audit-ux-express-application-1">{"Audit UX express · Application de commande de repas"}</p>
              <div className="bureauesphistorique__zone-interactive-devis-pret-1" />
              <div className="bureauesphistorique__zone-interactive-prototype-p-1" />
              <div className="bureauesphistorique__zone-interactive-devis-accep-1" />
            </div>
            <div className="bureauesphistorique__cadre-9">
              <h2 className="bureauesphistorique__plus-ancien-1">{"Plus ancien"}</h2>
              <div className="bureauesphistorique__cadre-10" />
              <p className="bureauesphistorique__rapport-ouvert-1">{"Rapport ouvert"}</p>
              <p className="bureauesphistorique__audit-ux-express-site-de-res-1">{"Audit UX express · Site de réservation"}</p>
              <div className="bureauesphistorique__cadre-11" />
              <p className="bureauesphistorique__demande-envoyee-1">{"Demande envoyée"}</p>
              <p className="bureauesphistorique__maquettes-de-site-6-ecrans-v-2">{"Maquettes de site · 6 écrans, version mobile"}</p>
              <div className="bureauesphistorique__zone-interactive-rapport-ouv-1" />
              <div className="bureauesphistorique__zone-interactive-demande-env-1" />
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
