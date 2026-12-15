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
import './EspRefuse.css'

export default function BureauEspEspRefuse() {
  return (
    <Bureau hauteur={1271}>
      <div className="bureauespesprefuse__racine">
        <div className="bureauespesprefuse__icone-aira-1">
          <div className="bureauespesprefuse__group-1">
            <img className="bureauespesprefuse__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespesprefuse__group-2">
              <img className="bureauespesprefuse__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespesprefuse__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespesprefuse__aira-1">{"AIRA"}</span>
        <p className="bureauespesprefuse__offres-1">{"Offres"}</p>
        <p className="bureauespesprefuse__travaux-1">{"Travaux"}</p>
        <p className="bureauespesprefuse__a-propos-1">{"À propos"}</p>
        <p className="bureauespesprefuse__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespesprefuse__cadre-1">
          <p className="bureauespesprefuse__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespesprefuse__section-1-1">
          <h2 className="bureauespesprefuse__mon-espace-2">{"Mon espace."}</h2>
          <img className="bureauespesprefuse__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespesprefuse__section-2-1">
          <div className="bureauespesprefuse__cadre-2">
            <Link className="bureauespesprefuse__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <Link className="bureauespesprefuse__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespesprefuse__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespesprefuse__zone-interactive-demandes-1" />
            <div className="bureauespesprefuse__zone-interactive-documents-1" />
            <div className="bureauespesprefuse__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespesprefuse__section-3-1">
          <div className="bureauespesprefuse__cadre-3">
            <div className="bureauespesprefuse__cadre-4">
              <p className="bureauespesprefuse__votre-projet-1">{"Votre projet"}</p>
              <h2 className="bureauespesprefuse__devis-refuse-1">{"Devis refusé"}</h2>
              <p className="bureauespesprefuse__rien-ne-demarre-vous-pouvez--1">{"Rien ne démarre. Vous pouvez demander un nouveau devis."}</p>
              <Link className="bureauespesprefuse__cadre-5" to="/devis">
                <span className="bureauespesprefuse__demander-un-devis-1">{"Demander un devis"}</span>
              </Link>
            </div>
            <Link className="bureauespesprefuse__cadre-6" to="/mon-espace/devis/refuse">
              <span className="bureauespesprefuse__mon-devis-1">{"Mon devis"}</span>
              <span className="bureauespesprefuse__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 38.72}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 15.84}}>{"FCFA"}</span></span>
              <div className="bureauespesprefuse__cadre-7">
                <span className="bureauespesprefuse__refuse-1">{"Refusé"}</span>
              </div>
            </Link>
            <div className="bureauespesprefuse__cadre-8">
              <Link className="bureauespesprefuse__documents-2" to="/mon-espace/documents">{"Documents"}</Link>
              <div className="bureauespesprefuse__cadre-9">
                <div className="bureauespesprefuse__cadre-10" />
                <p className="bureauespesprefuse__devis-accepte-1">{"Devis accepté"}</p>
                <p className="bureauespesprefuse__pdf-1">{"PDF"}</p>
                <p className="bureauespesprefuse__x-1">{"→"}</p>
              </div>
              <div className="bureauespesprefuse__cadre-11">
                <div className="bureauespesprefuse__cadre-12" />
                <p className="bureauespesprefuse__maquettes-mobiles-1">{"Maquettes mobiles"}</p>
                <p className="bureauespesprefuse__figma-1">{"FIGMA"}</p>
                <p className="bureauespesprefuse__x-2">{"→"}</p>
              </div>
              <div className="bureauespesprefuse__cadre-13">
                <div className="bureauespesprefuse__cadre-14" />
                <p className="bureauespesprefuse__brief-du-projet-1">{"Brief du projet"}</p>
                <p className="bureauespesprefuse__pdf-2">{"PDF"}</p>
                <p className="bureauespesprefuse__x-3">{"→"}</p>
              </div>
              <div className="bureauespesprefuse__cadre-15">
                <div className="bureauespesprefuse__cadre-16" />
                <p className="bureauespesprefuse__facture-d-acompte-1">{"Facture d’acompte"}</p>
                <p className="bureauespesprefuse__pdf-3">{"PDF"}</p>
                <p className="bureauespesprefuse__x-4">{"→"}</p>
              </div>
              <p className="bureauespesprefuse__4-fichiers-a-consulter-1">{"4 fichiers à consulter"}</p>
            </div>
            <div className="bureauespesprefuse__cadre-17">
              <Link className="bureauespesprefuse__historique-2" to="/mon-espace/historique">{"Historique"}</Link>
              <div className="bureauespesprefuse__cadre-18" />
              <p className="bureauespesprefuse__prochaine-etape-1">{"Prochaine étape"}</p>
              <p className="bureauespesprefuse__a-venir-1">{"À venir"}</p>
              <div className="bureauespesprefuse__cadre-19" />
              <p className="bureauespesprefuse__maquettes-mobiles-envoyees-1">{"Maquettes mobiles envoyées"}</p>
              <p className="bureauespesprefuse__hier-16-h-20-1">{"Hier, 16 h 20"}</p>
              <div className="bureauespesprefuse__cadre-20" />
              <p className="bureauespesprefuse__devis-accepte-2">{"Devis accepté"}</p>
              <p className="bureauespesprefuse__3-decembre-1">{"3 décembre"}</p>
              <div className="bureauespesprefuse__cadre-21" />
              <p className="bureauespesprefuse__demande-recue-1">{"Demande reçue"}</p>
              <p className="bureauespesprefuse__1-decembre-1">{"1 décembre"}</p>
            </div>
            <div className="bureauespesprefuse__cadre-22">
              <Link className="bureauespesprefuse__une-question-ecrivez-nous-su-1" to="/aide">{"Une question ? Écrivez-nous sur WhatsApp."}</Link>
              <div className="bureauespesprefuse__cadre-23">
                <p className="bureauespesprefuse__x-5">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
