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
import './DetAuditRecu.css'

export default function BureauEspDetAuditRecu() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdetauditrecu__racine">
        <div className="bureauespdetauditrecu__icone-aira-1">
          <div className="bureauespdetauditrecu__group-1">
            <img className="bureauespdetauditrecu__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetauditrecu__group-2">
              <img className="bureauespdetauditrecu__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetauditrecu__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetauditrecu__aira-1">{"AIRA"}</span>
        <p className="bureauespdetauditrecu__offres-1">{"Offres"}</p>
        <p className="bureauespdetauditrecu__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetauditrecu__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetauditrecu__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetauditrecu__cadre-1">
          <p className="bureauespdetauditrecu__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetauditrecu__section-1-1">
          <Link className="bureauespdetauditrecu__mes-demandes-1" to="/mon-espace/demandes">{"‹ Mes demandes"}</Link>
        </div>
        <div className="bureauespdetauditrecu__section-2-1">
          <h2 className="bureauespdetauditrecu__acompte-recu-1">{"Acompte reçu."}</h2>
          <img className="bureauespdetauditrecu__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetauditrecu__section-3-1">
          <div className="bureauespdetauditrecu__cadre-2">
            <div className="bureauespdetauditrecu__cadre-3">
              <p className="bureauespdetauditrecu__nous-avons-bien-recu-vos-100-1">{"Nous avons bien reçu vos 100 000 FCFA."}</p>
              <h2 className="bureauespdetauditrecu__ou-en-est-on-1">{"Où en est-on ?"}</h2>
              <div className="bureauespdetauditrecu__cadre-4">
                <div className="bureauespdetauditrecu__cadre-5" />
              </div>
              <div className="bureauespdetauditrecu__cadre-6" />
              <div className="bureauespdetauditrecu__cadre-7" />
              <div className="bureauespdetauditrecu__cadre-8" />
              <div className="bureauespdetauditrecu__cadre-9" />
              <p className="bureauespdetauditrecu__acompte-recu-2">{"ACOMPTE REÇU"}</p>
              <p className="bureauespdetauditrecu__analyse-1">{"ANALYSE"}</p>
              <p className="bureauespdetauditrecu__rapport-pret-1">{"RAPPORT PRÊT"}</p>
              <p className="bureauespdetauditrecu__rapport-en-5-jours-ouvres-1">{"Rapport en 5 jours ouvrés"}</p>
              <p className="bureauespdetauditrecu__a-partir-de-votre-accord-de--1">{"Délais comptés à partir de votre accord, de la première moitié payée et des accès donnés."}</p>
              <Link className="bureauespdetauditrecu__cadre-10" to="/mon-espace/demande/audit-solde">
                <span className="bureauespdetauditrecu__simulation-etape-suivante-1">{"Simulation : étape suivante"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
