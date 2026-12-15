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
import './DetAuditAncien.css'

export default function BureauEspDetAuditAncien() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdetauditancien__racine">
        <div className="bureauespdetauditancien__icone-aira-1">
          <div className="bureauespdetauditancien__group-1">
            <img className="bureauespdetauditancien__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetauditancien__group-2">
              <img className="bureauespdetauditancien__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetauditancien__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetauditancien__aira-1">{"AIRA"}</span>
        <p className="bureauespdetauditancien__offres-1">{"Offres"}</p>
        <p className="bureauespdetauditancien__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetauditancien__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetauditancien__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetauditancien__cadre-1">
          <p className="bureauespdetauditancien__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetauditancien__section-1-1">
          <Link className="bureauespdetauditancien__mes-demandes-1" to="/mon-espace/demandes">{"‹ Mes demandes"}</Link>
        </div>
        <div className="bureauespdetauditancien__section-2-1">
          <h2 className="bureauespdetauditancien__site-de-reservation-1">{"Site de réservation."}</h2>
          <img className="bureauespdetauditancien__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetauditancien__section-3-1">
          <div className="bureauespdetauditancien__cadre-2">
            <div className="bureauespdetauditancien__cadre-3">
              <div className="bureauespdetauditancien__cadre-4">
                <p className="bureauespdetauditancien__rapport-ouvert-1">{"Rapport ouvert"}</p>
              </div>
              <p className="bureauespdetauditancien__audit-ux-express-1">{"Audit UX express"}</p>
              <Link className="bureauespdetauditancien__cadre-5" to="/mon-espace/demande/rapport">
                <span className="bureauespdetauditancien__voir-le-rapport-1">{"Voir le rapport"}</span>
              </Link>
            </div>
            <div className="bureauespdetauditancien__cadre-6">
              <h2 className="bureauespdetauditancien__ou-en-est-on-1">{"Où en est-on ?"}</h2>
              <div className="bureauespdetauditancien__cadre-7" />
              <div className="bureauespdetauditancien__cadre-8" />
              <div className="bureauespdetauditancien__cadre-9" />
              <div className="bureauespdetauditancien__cadre-10" />
              <div className="bureauespdetauditancien__cadre-11" />
              <div className="bureauespdetauditancien__cadre-12" />
              <div className="bureauespdetauditancien__cadre-13" />
              <div className="bureauespdetauditancien__cadre-14" />
              <div className="bureauespdetauditancien__cadre-15" />
              <p className="bureauespdetauditancien__demande-envoyee-1">{"DEMANDE ENVOYÉE"}</p>
              <p className="bureauespdetauditancien__devis-accepte-1">{"DEVIS ACCEPTÉ"}</p>
              <p className="bureauespdetauditancien__acompte-1">{"ACOMPTE"}</p>
              <p className="bureauespdetauditancien__audit-en-cours-1">{"AUDIT EN COURS"}</p>
              <p className="bureauespdetauditancien__rapport-1">{"RAPPORT"}</p>
            </div>
            <div className="bureauespdetauditancien__cadre-16">
              <h2 className="bureauespdetauditancien__documents-1">{"Documents"}</h2>
              <div className="bureauespdetauditancien__cadre-17">
                <div className="bureauespdetauditancien__cadre-18">
                  <p className="bureauespdetauditancien__pdf-1">{"PDF"}</p>
                </div>
                <p className="bureauespdetauditancien__rapport-d-audit-1">{"Rapport d’audit"}</p>
                <p className="bureauespdetauditancien__site-de-reservation-2">{"Site de réservation"}</p>
                <a className="bureauespdetauditancien__cadre-19" href={`${import.meta.env.BASE_URL}pdf/rapport-audit.pdf`} download>
                  <span className="bureauespdetauditancien__telecharger-1">{"Télécharger"}</span>
                </a>
              </div>
            </div>
            <div className="bureauespdetauditancien__cadre-20">
              <Link className="bureauespdetauditancien__ecrire-a-l-equipe-sur-whatsa-1" to="/aide">{"Écrire à l’équipe sur WhatsApp"}</Link>
              <div className="bureauespdetauditancien__cadre-21">
                <p className="bureauespdetauditancien__x-1">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
