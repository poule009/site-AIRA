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
import './DocPdfPret.css'

export default function BureauEspDocPdfPret() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdocpdfpret__racine">
        <div className="bureauespdocpdfpret__icone-aira-1">
          <div className="bureauespdocpdfpret__group-1">
            <img className="bureauespdocpdfpret__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdocpdfpret__group-2">
              <img className="bureauespdocpdfpret__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdocpdfpret__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdocpdfpret__aira-1">{"AIRA"}</span>
        <p className="bureauespdocpdfpret__offres-1">{"Offres"}</p>
        <p className="bureauespdocpdfpret__travaux-1">{"Travaux"}</p>
        <p className="bureauespdocpdfpret__a-propos-1">{"À propos"}</p>
        <p className="bureauespdocpdfpret__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdocpdfpret__cadre-1">
          <p className="bureauespdocpdfpret__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdocpdfpret__cadre-2">
          <p className="bureauespdocpdfpret__telechargement-simule-aucun--1">{"Téléchargement simulé : aucun PDF n’est enregistré."}</p>
          <div className="bureauespdocpdfpret__cadre-3">
            <p className="bureauespdocpdfpret__x-1">{"✓"}</p>
          </div>
        </div>
        <div className="bureauespdocpdfpret__section-1-1">
          <h2 className="bureauespdocpdfpret__mes-documents-1">{"Mes documents."}</h2>
          <img className="bureauespdocpdfpret__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdocpdfpret__section-2-1">
          <div className="bureauespdocpdfpret__cadre-4">
            <Link className="bureauespdocpdfpret__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <div className="bureauespdocpdfpret__cadre-5">
              <Link className="bureauespdocpdfpret__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            </div>
            <Link className="bureauespdocpdfpret__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespdocpdfpret__zone-interactive-demandes-1" />
            <div className="bureauespdocpdfpret__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespdocpdfpret__section-3-1">
          <div className="bureauespdocpdfpret__cadre-6">
            <div className="bureauespdocpdfpret__cadre-7">
              <div className="bureauespdocpdfpret__cadre-8">
                <div className="bureauespdocpdfpret__cadre-9">
                  <p className="bureauespdocpdfpret__pdf-1">{"PDF"}</p>
                </div>
                <p className="bureauespdocpdfpret__devis-de-l-audit-1">{"Devis de l’audit"}</p>
                <p className="bureauespdocpdfpret__application-de-commande-de-r-1">{"Application de commande de repas"}</p>
                <a className="bureauespdocpdfpret__cadre-10" href={`${import.meta.env.BASE_URL}pdf/devis-audit.pdf`} download>
                  <span className="bureauespdocpdfpret__telecharger-1">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocpdfpret__cadre-11">
                <div className="bureauespdocpdfpret__cadre-12">
                  <p className="bureauespdocpdfpret__pdf-2">{"PDF"}</p>
                </div>
                <p className="bureauespdocpdfpret__devis-des-maquettes-de-site-1">{"Devis des maquettes de site"}</p>
                <p className="bureauespdocpdfpret__6-ecrans-version-mobile-1">{"6 écrans, version mobile"}</p>
                <a className="bureauespdocpdfpret__cadre-13" href={`${import.meta.env.BASE_URL}pdf/devis-site.pdf`} download>
                  <span className="bureauespdocpdfpret__telecharger-2">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocpdfpret__cadre-14">
                <div className="bureauespdocpdfpret__cadre-15">
                  <p className="bureauespdocpdfpret__pdf-3">{"PDF"}</p>
                </div>
                <p className="bureauespdocpdfpret__devis-des-maquettes-d-applic-1">{"Devis des maquettes d’application"}</p>
                <p className="bureauespdocpdfpret__5-ecrans-version-mobile-1">{"5 écrans, version mobile"}</p>
                <a className="bureauespdocpdfpret__cadre-16" href={`${import.meta.env.BASE_URL}pdf/devis-application.pdf`} download>
                  <span className="bureauespdocpdfpret__telecharger-3">{"Télécharger"}</span>
                </a>
              </div>
              <div className="bureauespdocpdfpret__cadre-17">
                <div className="bureauespdocpdfpret__cadre-18">
                  <p className="bureauespdocpdfpret__pdf-4">{"PDF"}</p>
                </div>
                <p className="bureauespdocpdfpret__rapport-d-audit-1">{"Rapport d’audit"}</p>
                <p className="bureauespdocpdfpret__site-de-reservation-1">{"Site de réservation"}</p>
                <a className="bureauespdocpdfpret__cadre-19" href={`${import.meta.env.BASE_URL}pdf/rapport-audit.pdf`} download>
                  <span className="bureauespdocpdfpret__telecharger-4">{"Télécharger"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
