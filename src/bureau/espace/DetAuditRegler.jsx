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
import './DetAuditRegler.css'

export default function BureauEspDetAuditRegler() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespdetauditregler__racine">
        <div className="bureauespdetauditregler__icone-aira-1">
          <div className="bureauespdetauditregler__group-1">
            <img className="bureauespdetauditregler__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespdetauditregler__group-2">
              <img className="bureauespdetauditregler__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespdetauditregler__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespdetauditregler__aira-1">{"AIRA"}</span>
        <p className="bureauespdetauditregler__offres-1">{"Offres"}</p>
        <p className="bureauespdetauditregler__travaux-1">{"Travaux"}</p>
        <p className="bureauespdetauditregler__a-propos-1">{"À propos"}</p>
        <p className="bureauespdetauditregler__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespdetauditregler__cadre-1">
          <p className="bureauespdetauditregler__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespdetauditregler__section-1-1">
          <Link className="bureauespdetauditregler__mes-demandes-1" to="/mon-espace/demandes">{"‹ Mes demandes"}</Link>
        </div>
        <div className="bureauespdetauditregler__section-2-1">
          <h2 className="bureauespdetauditregler__regler-l-acompte-1">{"Régler l’acompte."}</h2>
          <img className="bureauespdetauditregler__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespdetauditregler__section-3-1">
          <div className="bureauespdetauditregler__cadre-2">
            <div className="bureauespdetauditregler__cadre-3">
              <p className="bureauespdetauditregler__100-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 56.32}}>{"100 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 19.36}}>{"FCFA"}</span></p>
              <h2 className="bureauespdetauditregler__la-premiere-moitie-pour-dema-1">{"La première moitié, pour démarrer."}</h2>
              <p className="bureauespdetauditregler__les-100-000-fcfa-restants-qu-1">{"Les 100 000 FCFA restants quand le rapport est prêt."}</p>
            </div>
            <div className="bureauespdetauditregler__cadre-4">
              <h2 className="bureauespdetauditregler__comment-payer-1">{"Comment payer ?"}</h2>
              <div className="bureauespdetauditregler__cadre-5">
                <p className="bureauespdetauditregler__wave-1">{"Wave"}</p>
                <div className="bureauespdetauditregler__cadre-6">
                  <div className="bureauespdetauditregler__cadre-7" />
                </div>
              </div>
              <div className="bureauespdetauditregler__cadre-8">
                <p className="bureauespdetauditregler__orange-money-1">{"Orange Money"}</p>
                <div className="bureauespdetauditregler__cadre-9" />
              </div>
              <div className="bureauespdetauditregler__cadre-10">
                <p className="bureauespdetauditregler__virement-1">{"Virement"}</p>
                <div className="bureauespdetauditregler__cadre-11" />
              </div>
              <Link className="bureauespdetauditregler__cadre-12" to="/mon-espace/demande/audit-recu">
                <span className="bureauespdetauditregler__recevoir-les-instructions-1">{"Recevoir les instructions"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
