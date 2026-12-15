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
import './DemToutes.css'

export default function BureauEspDemToutes() {
  return (
    <Bureau hauteur={1342}>
      <div className="bureauespdemtoutes__racine">
        <div className="bureauespdemtoutes__icone-aira-1">
          <div className="bureauespdemtoutes__group-1">
            <img className="bureauespdemtoutes__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdemtoutes__group-2">
              <img className="bureauespdemtoutes__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdemtoutes__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdemtoutes__aira-1">{"AIRA"}</span>
        <p className="bureauespdemtoutes__offres-1">{"Offres"}</p>
        <p className="bureauespdemtoutes__travaux-1">{"Travaux"}</p>
        <p className="bureauespdemtoutes__a-propos-1">{"À propos"}</p>
        <p className="bureauespdemtoutes__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdemtoutes__cadre-1">
          <p className="bureauespdemtoutes__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdemtoutes__section-1-1">
          <h2 className="bureauespdemtoutes__mes-demandes-1">{"Mes demandes."}</h2>
          <img className="bureauespdemtoutes__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
          <Link className="bureauespdemtoutes__cadre-2" to="/devis">
            <span className="bureauespdemtoutes__nouvelle-demande-1">{"Nouvelle demande"}</span>
          </Link>
        </div>
        <div className="bureauespdemtoutes__section-2-1">
          <div className="bureauespdemtoutes__cadre-3">
            <div className="bureauespdemtoutes__cadre-4">
              <Link className="bureauespdemtoutes__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            </div>
            <Link className="bureauespdemtoutes__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespdemtoutes__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespdemtoutes__zone-interactive-documents-1" />
            <div className="bureauespdemtoutes__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespdemtoutes__section-3-1">
          <div className="bureauespdemtoutes__cadre-5">
            <div className="bureauespdemtoutes__cadre-6">
              <Link className="bureauespdemtoutes__toutes-1" to="/mon-espace/demandes">{"Toutes"}</Link>
            </div>
            <div className="bureauespdemtoutes__cadre-7">
              <Link className="bureauespdemtoutes__a-vous-1" to="/mon-espace/demandes/a-vous">{"À vous"}</Link>
            </div>
            <div className="bureauespdemtoutes__cadre-8">
              <Link className="bureauespdemtoutes__chez-nous-1" to="/mon-espace/demandes/chez-nous">{"Chez nous"}</Link>
            </div>
            <div className="bureauespdemtoutes__cadre-9">
              <Link className="bureauespdemtoutes__terminees-1" to="/mon-espace/demandes/terminees">{"Terminées"}</Link>
            </div>
            <h2 className="bureauespdemtoutes__a-faire-1">{"À faire"}</h2>
            <Link className="bureauespdemtoutes__cadre-10" to="/mon-espace/demande/audit-acompte">
              <span className="bureauespdemtoutes__payer-l-acompte-de-l-audit-1">{"Payer l’acompte de l’audit"}</span>
              <span className="bureauespdemtoutes__le-rapport-demarre-des-que-l-1">{"Le rapport démarre dès que la première moitié est payée."}</span>
              <div className="bureauespdemtoutes__cadre-11">
                <span className="bureauespdemtoutes__payer-l-acompte-1">{"Payer l’acompte"}</span>
              </div>
            </Link>
            <Link className="bureauespdemtoutes__cadre-12" to="/mon-espace/demande/site-prototype">
              <span className="bureauespdemtoutes__essayer-votre-prototype-1">{"Essayer votre prototype"}</span>
              <span className="bureauespdemtoutes__maquettes-de-site-un-tour-de-1">{"Maquettes de site · un tour de retours est compris."}</span>
              <div className="bureauespdemtoutes__cadre-13">
                <span className="bureauespdemtoutes__voir-le-prototype-1">{"Voir le prototype"}</span>
              </div>
            </Link>
            <div className="bureauespdemtoutes__cadre-14">
              <h2 className="bureauespdemtoutes__repondre-au-devis-1">{"Répondre au devis"}</h2>
              <p className="bureauespdemtoutes__maquettes-d-application-rien-1">{"Maquettes d’application · rien ne démarre sans votre accord."}</p>
              <div className="bureauespdemtoutes__cadre-15">
                <p className="bureauespdemtoutes__voir-mon-devis-1">{"Voir mon devis"}</p>
              </div>
            </div>
            <div className="bureauespdemtoutes__cadre-16">
              <Link className="bureauespdemtoutes__toutes-mes-demandes-1" to="/mon-espace/demandes">{"Toutes mes demandes"}</Link>
              <div className="bureauespdemtoutes__cadre-17">
                <p className="bureauespdemtoutes__audit-ux-express-1">{"Audit UX express"}</p>
                <p className="bureauespdemtoutes__application-de-commande-de-r-1">{"Application de commande de repas"}</p>
                <div className="bureauespdemtoutes__cadre-18">
                  <p className="bureauespdemtoutes__acompte-a-payer-1">{"Acompte à payer"}</p>
                </div>
                <div className="bureauespdemtoutes__cadre-19">
                  <p className="bureauespdemtoutes__x-1">{"›"}</p>
                </div>
              </div>
              <div className="bureauespdemtoutes__cadre-20">
                <p className="bureauespdemtoutes__maquettes-de-site-1">{"Maquettes de site"}</p>
                <p className="bureauespdemtoutes__6-ecrans-version-mobile-1">{"6 écrans, version mobile"}</p>
                <div className="bureauespdemtoutes__cadre-21">
                  <p className="bureauespdemtoutes__prototype-pret-1">{"Prototype prêt"}</p>
                </div>
                <div className="bureauespdemtoutes__cadre-22">
                  <p className="bureauespdemtoutes__x-2">{"›"}</p>
                </div>
              </div>
              <div className="bureauespdemtoutes__cadre-23">
                <p className="bureauespdemtoutes__maquettes-d-application-1">{"Maquettes d’application"}</p>
                <p className="bureauespdemtoutes__5-ecrans-version-mobile-1">{"5 écrans, version mobile"}</p>
                <div className="bureauespdemtoutes__cadre-24">
                  <p className="bureauespdemtoutes__devis-pret-1">{"Devis prêt"}</p>
                </div>
                <div className="bureauespdemtoutes__cadre-25">
                  <p className="bureauespdemtoutes__x-3">{"›"}</p>
                </div>
              </div>
              <div className="bureauespdemtoutes__cadre-26">
                <p className="bureauespdemtoutes__audit-ux-express-2">{"Audit UX express"}</p>
                <p className="bureauespdemtoutes__site-de-reservation-1">{"Site de réservation"}</p>
                <div className="bureauespdemtoutes__cadre-27">
                  <p className="bureauespdemtoutes__rapport-ouvert-1">{"Rapport ouvert"}</p>
                </div>
                <div className="bureauespdemtoutes__cadre-28">
                  <p className="bureauespdemtoutes__x-4">{"›"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
