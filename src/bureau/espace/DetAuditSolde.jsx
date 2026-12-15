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
import './DetAuditSolde.css'

export default function BureauEspDetAuditSolde() {
  return (
    <Bureau hauteur={908}>
      <div className="bureauespdetauditsolde__racine">
        <div className="bureauespdetauditsolde__icone-aira-1">
          <div className="bureauespdetauditsolde__group-1">
            <img className="bureauespdetauditsolde__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetauditsolde__group-2">
              <img className="bureauespdetauditsolde__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetauditsolde__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetauditsolde__aira-1">{"AIRA"}</span>
        <p className="bureauespdetauditsolde__offres-1">{"Offres"}</p>
        <p className="bureauespdetauditsolde__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetauditsolde__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetauditsolde__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetauditsolde__cadre-1">
          <p className="bureauespdetauditsolde__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetauditsolde__section-1-1">
          <Link className="bureauespdetauditsolde__mes-demandes-1" to="/mon-espace/demandes">{"‹ Mes demandes"}</Link>
        </div>
        <div className="bureauespdetauditsolde__section-2-1">
          <h2 className="bureauespdetauditsolde__votre-rapport-est-pret-1">{"Votre rapport est prêt."}</h2>
          <img className="bureauespdetauditsolde__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetauditsolde__section-3-1">
          <div className="bureauespdetauditsolde__cadre-2">
            <div className="bureauespdetauditsolde__cadre-3">
              <h2 className="bureauespdetauditsolde__en-bref-2-problemes-1">{"En bref : 2 problèmes."}</h2>
              <div className="bureauespdetauditsolde__cadre-4">
                <p className="bureauespdetauditsolde__1-bloquant-1">{"1 bloquant"}</p>
              </div>
              <div className="bureauespdetauditsolde__cadre-5">
                <p className="bureauespdetauditsolde__1-important-1">{"1 important"}</p>
              </div>
              <p className="bureauespdetauditsolde__le-detail-s-ouvre-apres-le-s-1">{"Le détail s’ouvre après le solde."}</p>
            </div>
            <div className="bureauespdetauditsolde__cadre-6">
              <h2 className="bureauespdetauditsolde__regler-le-solde-1">{"Régler le solde."}</h2>
              <p className="bureauespdetauditsolde__100-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 42.24}}>{"100 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 17.6}}>{"FCFA"}</span></p>
              <p className="bureauespdetauditsolde__la-seconde-moitie-1">{"La seconde moitié."}</p>
              <div className="bureauespdetauditsolde__cadre-7">
                <p className="bureauespdetauditsolde__wave-1">{"Wave"}</p>
                <div className="bureauespdetauditsolde__cadre-8">
                  <div className="bureauespdetauditsolde__cadre-9" />
                </div>
              </div>
              <div className="bureauespdetauditsolde__cadre-10">
                <p className="bureauespdetauditsolde__orange-money-1">{"Orange Money"}</p>
                <div className="bureauespdetauditsolde__cadre-11" />
              </div>
              <div className="bureauespdetauditsolde__cadre-12">
                <p className="bureauespdetauditsolde__virement-1">{"Virement"}</p>
                <div className="bureauespdetauditsolde__cadre-13" />
              </div>
              <Link className="bureauespdetauditsolde__cadre-14" to="/mon-espace/demande/audit-rapport">
                <span className="bureauespdetauditsolde__recevoir-les-instructions-1">{"Recevoir les instructions"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
