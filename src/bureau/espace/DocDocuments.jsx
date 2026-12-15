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
import './DocDocuments.css'

export default function BureauEspDocDocuments() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdocdocuments__racine">
        <div className="bureauespdocdocuments__icone-aira-1">
          <div className="bureauespdocdocuments__group-1">
            <img className="bureauespdocdocuments__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdocdocuments__group-2">
              <img className="bureauespdocdocuments__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdocdocuments__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdocdocuments__aira-1">{"AIRA"}</span>
        <p className="bureauespdocdocuments__offres-1">{"Offres"}</p>
        <p className="bureauespdocdocuments__travaux-1">{"Travaux"}</p>
        <p className="bureauespdocdocuments__a-propos-1">{"À propos"}</p>
        <p className="bureauespdocdocuments__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdocdocuments__cadre-1">
          <p className="bureauespdocdocuments__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdocdocuments__section-1-1">
          <h2 className="bureauespdocdocuments__mes-documents-1">{"Mes documents."}</h2>
          <img className="bureauespdocdocuments__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdocdocuments__section-2-1">
          <div className="bureauespdocdocuments__cadre-2">
            <Link className="bureauespdocdocuments__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <div className="bureauespdocdocuments__cadre-3">
              <Link className="bureauespdocdocuments__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            </div>
            <Link className="bureauespdocdocuments__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespdocdocuments__zone-interactive-demandes-1" />
            <div className="bureauespdocdocuments__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespdocdocuments__section-3-1">
          <div className="bureauespdocdocuments__cadre-4">
            <div className="bureauespdocdocuments__cadre-5">
              <div className="bureauespdocdocuments__cadre-6">
                <div className="bureauespdocdocuments__cadre-7">
                  <p className="bureauespdocdocuments__pdf-1">{"PDF"}</p>
                </div>
                <p className="bureauespdocdocuments__devis-de-l-audit-1">{"Devis de l’audit"}</p>
                <p className="bureauespdocdocuments__application-de-commande-de-r-1">{"Application de commande de repas"}</p>
                <a className="bureauespdocdocuments__cadre-8" href={`${import.meta.env.BASE_URL}pdf/devis-audit.pdf`} download>
                  <span className="bureauespdocdocuments__telecharger-1">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocdocuments__cadre-9">
                <div className="bureauespdocdocuments__cadre-10">
                  <p className="bureauespdocdocuments__pdf-2">{"PDF"}</p>
                </div>
                <p className="bureauespdocdocuments__devis-des-maquettes-de-site-1">{"Devis des maquettes de site"}</p>
                <p className="bureauespdocdocuments__6-ecrans-version-mobile-1">{"6 écrans, version mobile"}</p>
                <a className="bureauespdocdocuments__cadre-11" href={`${import.meta.env.BASE_URL}pdf/devis-site.pdf`} download>
                  <span className="bureauespdocdocuments__telecharger-2">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocdocuments__cadre-12">
                <div className="bureauespdocdocuments__cadre-13">
                  <p className="bureauespdocdocuments__pdf-3">{"PDF"}</p>
                </div>
                <p className="bureauespdocdocuments__devis-des-maquettes-d-applic-1">{"Devis des maquettes d’application"}</p>
                <p className="bureauespdocdocuments__5-ecrans-version-mobile-1">{"5 écrans, version mobile"}</p>
                <a className="bureauespdocdocuments__cadre-14" href={`${import.meta.env.BASE_URL}pdf/devis-application.pdf`} download>
                  <span className="bureauespdocdocuments__telecharger-3">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocdocuments__cadre-15">
                <div className="bureauespdocdocuments__cadre-16">
                  <p className="bureauespdocdocuments__pdf-4">{"PDF"}</p>
                </div>
                <p className="bureauespdocdocuments__rapport-d-audit-1">{"Rapport d’audit"}</p>
                <p className="bureauespdocdocuments__site-de-reservation-1">{"Site de réservation"}</p>
                <a className="bureauespdocdocuments__cadre-17" href={`${import.meta.env.BASE_URL}pdf/rapport-audit.pdf`} download>
                  <span className="bureauespdocdocuments__telecharger-4">{"Télécharger"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
