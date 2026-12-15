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
import './EspNouveau.css'

export default function BureauEspEspNouveau() {
  return (
    <Bureau hauteur={1201}>
      <div className="bureauespespnouveau__racine">
        <div className="bureauespespnouveau__icone-aira-1">
          <div className="bureauespespnouveau__group-1">
            <img className="bureauespespnouveau__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespespnouveau__group-2">
              <img className="bureauespespnouveau__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespespnouveau__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespespnouveau__aira-1">{"AIRA"}</span>
        <p className="bureauespespnouveau__offres-1">{"Offres"}</p>
        <p className="bureauespespnouveau__travaux-1">{"Travaux"}</p>
        <p className="bureauespespnouveau__a-propos-1">{"À propos"}</p>
        <p className="bureauespespnouveau__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespespnouveau__cadre-1">
          <p className="bureauespespnouveau__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespespnouveau__section-1-1">
          <h2 className="bureauespespnouveau__mon-espace-2">{"Mon espace."}</h2>
          <img className="bureauespespnouveau__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespespnouveau__section-2-1">
          <div className="bureauespespnouveau__cadre-2">
            <Link className="bureauespespnouveau__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <Link className="bureauespespnouveau__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespespnouveau__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespespnouveau__zone-interactive-demandes-1" />
            <div className="bureauespespnouveau__zone-interactive-documents-1" />
            <div className="bureauespespnouveau__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespespnouveau__section-3-1">
          <div className="bureauespespnouveau__cadre-3">
            <div className="bureauespespnouveau__cadre-4">
              <p className="bureauespespnouveau__votre-projet-1">{"Votre projet"}</p>
              <h2 className="bureauespespnouveau__votre-projet-commence-ici-1">{"Votre projet commence ici."}</h2>
              <p className="bureauespespnouveau__dites-nous-ce-qui-bloque-nou-1">{"Dites-nous ce qui bloque. Nous vous répondons avec un devis."}</p>
              <div className="bureauespespnouveau__cadre-5">
                <p className="bureauespespnouveau__demarrer-mon-projet-2">{"Démarrer mon projet"}</p>
              </div>
            </div>
            <Link className="bureauespespnouveau__cadre-6" to="/devis">
              <span className="bureauespespnouveau__mon-devis-1">{"Mon devis"}</span>
              <span className="bureauespespnouveau__pas-encore-de-devis-1">{"Pas encore de devis"}</span>
              <span className="bureauespespnouveau__calculez-votre-prix-en-2-min-1">{"Calculez votre prix en 2 minutes."}</span>
              <Link className="bureauespespnouveau__cadre-7" to="/devis">
                <span className="bureauespespnouveau__calculer-1">{"Calculer"}</span>
              </Link>
            </Link>
            <Link className="bureauespespnouveau__cadre-8" to="/mon-espace/documents">
              <span className="bureauespespnouveau__documents-2">{"Documents"}</span>
              <div className="bureauespespnouveau__cadre-9" />
              <div className="bureauespespnouveau__cadre-10" />
              <div className="bureauespespnouveau__cadre-11" />
              <span className="bureauespespnouveau__rien-a-lire-vos-fichiers-arr-1">{"Rien à lire. Vos fichiers arriveront ici dès la première maquette."}</span>
            </Link>
            <Link className="bureauespespnouveau__cadre-12" to="/mon-espace/historique">
              <span className="bureauespespnouveau__historique-2">{"Historique"}</span>
              <div className="bureauespespnouveau__cadre-13" />
              <span className="bureauespespnouveau__chaque-etape-de-votre-projet-1">{"Chaque étape de votre projet s’écrira ici."}</span>
              <span className="bureauespespnouveau__des-votre-premiere-demande-1">{"Dès votre première demande"}</span>
            </Link>
            <div className="bureauespespnouveau__cadre-14">
              <Link className="bureauespespnouveau__une-question-ecrivez-nous-su-1" to="/aide">{"Une question ? Écrivez-nous sur WhatsApp."}</Link>
              <div className="bureauespespnouveau__cadre-15">
                <p className="bureauespespnouveau__x-1">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
