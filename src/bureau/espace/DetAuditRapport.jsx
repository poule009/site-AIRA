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
import './DetAuditRapport.css'

export default function BureauEspDetAuditRapport() {
  return (
    <Bureau hauteur={1131}>
      <div className="bureauespdetauditrapport__racine">
        <div className="bureauespdetauditrapport__icone-aira-1">
          <div className="bureauespdetauditrapport__group-1">
            <img className="bureauespdetauditrapport__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetauditrapport__group-2">
              <img className="bureauespdetauditrapport__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrapport__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetauditrapport__aira-1">{"AIRA"}</span>
        <p className="bureauespdetauditrapport__offres-1">{"Offres"}</p>
        <p className="bureauespdetauditrapport__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetauditrapport__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetauditrapport__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetauditrapport__cadre-1">
          <p className="bureauespdetauditrapport__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetauditrapport__section-1-1">
          <Link className="bureauespdetauditrapport__mes-demandes-1" to="/mon-espace/demandes">{"‹ Mes demandes"}</Link>
        </div>
        <div className="bureauespdetauditrapport__section-2-1">
          <h2 className="bureauespdetauditrapport__application-de-commande-de-r-1">{"Application de commande de repas."}</h2>
          <img className="bureauespdetauditrapport__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetauditrapport__section-3-1">
          <div className="bureauespdetauditrapport__cadre-2">
            <div className="bureauespdetauditrapport__cadre-3">
              <div className="bureauespdetauditrapport__cadre-4">
                <p className="bureauespdetauditrapport__rapport-ouvert-1">{"Rapport ouvert"}</p>
              </div>
              <p className="bureauespdetauditrapport__audit-ux-express-1">{"Audit UX express"}</p>
              <Link className="bureauespdetauditrapport__cadre-5" to="/mon-espace/demande/rapport">
                <span className="bureauespdetauditrapport__voir-le-rapport-1">{"Voir le rapport"}</span>
              </Link>
            </div>
            <div className="bureauespdetauditrapport__cadre-6">
              <h2 className="bureauespdetauditrapport__ou-en-est-on-1">{"Où en est-on ?"}</h2>
              <div className="bureauespdetauditrapport__cadre-7" />
              <div className="bureauespdetauditrapport__cadre-8" />
              <div className="bureauespdetauditrapport__cadre-9" />
              <div className="bureauespdetauditrapport__cadre-10" />
              <div className="bureauespdetauditrapport__cadre-11" />
              <div className="bureauespdetauditrapport__cadre-12" />
              <div className="bureauespdetauditrapport__cadre-13" />
              <div className="bureauespdetauditrapport__cadre-14" />
              <div className="bureauespdetauditrapport__cadre-15" />
              <p className="bureauespdetauditrapport__demande-envoyee-1">{"DEMANDE ENVOYÉE"}</p>
              <p className="bureauespdetauditrapport__devis-accepte-1">{"DEVIS ACCEPTÉ"}</p>
              <p className="bureauespdetauditrapport__acompte-1">{"ACOMPTE"}</p>
              <p className="bureauespdetauditrapport__audit-en-cours-1">{"AUDIT EN COURS"}</p>
              <p className="bureauespdetauditrapport__rapport-1">{"RAPPORT"}</p>
            </div>
            <div className="bureauespdetauditrapport__cadre-16">
              <h2 className="bureauespdetauditrapport__documents-1">{"Documents"}</h2>
              <div className="bureauespdetauditrapport__cadre-17">
                <div className="bureauespdetauditrapport__cadre-18">
                  <p className="bureauespdetauditrapport__pdf-1">{"PDF"}</p>
                </div>
                <p className="bureauespdetauditrapport__rapport-d-audit-1">{"Rapport d’audit"}</p>
                <p className="bureauespdetauditrapport__application-de-commande-de-r-2">{"Application de commande de repas"}</p>
                <a className="bureauespdetauditrapport__cadre-19" href={`${import.meta.env.BASE_URL}pdf/rapport-audit.pdf`} download>
                  <span className="bureauespdetauditrapport__telecharger-1">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdetauditrapport__cadre-20">
                <div className="bureauespdetauditrapport__cadre-21">
                  <p className="bureauespdetauditrapport__pdf-2">{"PDF"}</p>
                </div>
                <p className="bureauespdetauditrapport__devis-de-l-audit-1">{"Devis de l’audit"}</p>
                <p className="bureauespdetauditrapport__application-de-commande-de-r-3">{"Application de commande de repas"}</p>
                <a className="bureauespdetauditrapport__cadre-22" href={`${import.meta.env.BASE_URL}pdf/devis-audit.pdf`} download>
                  <span className="bureauespdetauditrapport__telecharger-2">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdetauditrapport__cadre-23">
                <div className="bureauespdetauditrapport__cadre-24">
                  <p className="bureauespdetauditrapport__pdf-3">{"PDF"}</p>
                </div>
                <p className="bureauespdetauditrapport__recu-de-l-acompte-1">{"Reçu de l’acompte"}</p>
                <p className="bureauespdetauditrapport__audit-ux-express-application-1">{"Audit UX express · Application de commande de repas"}</p>
                <a className="bureauespdetauditrapport__cadre-25" href={`${import.meta.env.BASE_URL}pdf/recu-acompte.pdf`} download>
                  <span className="bureauespdetauditrapport__telecharger-3">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdetauditrapport__cadre-26">
                <div className="bureauespdetauditrapport__cadre-27">
                  <p className="bureauespdetauditrapport__pdf-4">{"PDF"}</p>
                </div>
                <p className="bureauespdetauditrapport__recu-du-solde-1">{"Reçu du solde"}</p>
                <p className="bureauespdetauditrapport__audit-ux-express-application-2">{"Audit UX express · Application de commande de repas"}</p>
                <a className="bureauespdetauditrapport__cadre-28" href={`${import.meta.env.BASE_URL}pdf/recu-solde.pdf`} download>
                  <span className="bureauespdetauditrapport__telecharger-4">{"Télécharger"}</span>
                </a>
              </div>
            </div>
            <div className="bureauespdetauditrapport__cadre-29">
              <Link className="bureauespdetauditrapport__ecrire-a-l-equipe-sur-whatsa-1" to="/aide">{"Écrire à l’équipe sur WhatsApp"}</Link>
              <div className="bureauespdetauditrapport__cadre-30">
                <p className="bureauespdetauditrapport__x-1">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
