import { Link } from 'react-router-dom'
import { ecrire, lire, valide } from '../../stockage.js'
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
import './EspFenAcompte.css'

export default function BureauEspEspFenAcompte() {
  return (
    <Bureau hauteur={1343}>
      <div className="bureauespespfenacompte__racine">
        <div className="bureauespespfenacompte__icone-aira-1">
          <div className="bureauespespfenacompte__group-1">
            <img className="bureauespespfenacompte__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespespfenacompte__group-2">
              <img className="bureauespespfenacompte__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespespfenacompte__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespespfenacompte__aira-1">{"AIRA"}</span>
        <p className="bureauespespfenacompte__offres-1">{"Offres"}</p>
        <p className="bureauespespfenacompte__travaux-1">{"Travaux"}</p>
        <p className="bureauespespfenacompte__a-propos-1">{"À propos"}</p>
        <p className="bureauespespfenacompte__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespespfenacompte__cadre-1">
          <p className="bureauespespfenacompte__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespespfenacompte__section-1-1">
          <h2 className="bureauespespfenacompte__mon-espace-2">{"Mon espace."}</h2>
          <img className="bureauespespfenacompte__trace-1" src={svgaaad481c} alt="" aria-hidden="true" />
        </div>
        <div className="bureauespespfenacompte__section-2-1">
          <div className="bureauespespfenacompte__cadre-2">
            <Link className="bureauespespfenacompte__demandes-1" to="/mon-espace/demandes">{"Demandes"}</Link>
            <Link className="bureauespespfenacompte__documents-1" to="/mon-espace/documents">{"Documents"}</Link>
            <Link className="bureauespespfenacompte__historique-1" to="/mon-espace/historique">{"Historique"}</Link>
            <div className="bureauespespfenacompte__zone-interactive-demandes-1" />
            <div className="bureauespespfenacompte__zone-interactive-documents-1" />
            <div className="bureauespespfenacompte__zone-interactive-historique-1" />
          </div>
        </div>
        <div className="bureauespespfenacompte__section-3-1">
          <div className="bureauespespfenacompte__cadre-3">
            <div className="bureauespespfenacompte__cadre-4">
              <p className="bureauespespfenacompte__votre-projet-1">{"Votre projet"}</p>
              <h2 className="bureauespespfenacompte__acompte-a-payer-1">{"Acompte à payer"}</h2>
              <div className="bureauespespfenacompte__cadre-5" />
              <div className="bureauespespfenacompte__cadre-6" />
              <div className="bureauespespfenacompte__cadre-7" />
              <div className="bureauespespfenacompte__cadre-8" />
              <div className="bureauespespfenacompte__cadre-9">
                <div className="bureauespespfenacompte__cadre-10" />
              </div>
              <div className="bureauespespfenacompte__cadre-11" />
              <div className="bureauespespfenacompte__cadre-12" />
              <div className="bureauespespfenacompte__cadre-13" />
              <div className="bureauespespfenacompte__cadre-14" />
              <p className="bureauespespfenacompte__demande-1">{"DEMANDE"}</p>
              <p className="bureauespespfenacompte__devis-1">{"DEVIS"}</p>
              <p className="bureauespespfenacompte__acompte-1">{"ACOMPTE"}</p>
              <p className="bureauespespfenacompte__maquettes-1">{"MAQUETTES"}</p>
              <p className="bureauespespfenacompte__livraison-1">{"LIVRAISON"}</p>
              <p className="bureauespespfenacompte__etape-3-sur-5-ensuite-vos-ma-1">{"Étape 3 sur 5 · Ensuite : vos maquettes"}</p>
              <p className="bureauespespfenacompte__votre-projet-demarre-une-foi-1">{"Votre projet démarre une fois l’acompte réglé."}</p>
              <Link className="bureauespespfenacompte__cadre-15" to="/mon-espace/etat/maquettes" onClick={() => { ecrire("etat", "maquettes") }}>
                <span className="bureauespespfenacompte__payer-l-acompte-1">{"Payer l’acompte"}</span>
              </Link>
            </div>
            <div className="bureauespespfenacompte__cadre-16">
              <Link className="bureauespespfenacompte__mon-devis-1" to="/mon-espace/devis/consultation">{"Mon devis"}</Link>
              <p className="bureauespespfenacompte__265-000-fcfa-1"><span style={{color: "#1c1220", fontWeight: 600, fontSize: 38.72}}>{"265 000 "}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 15.84}}>{"FCFA"}</span></p>
              <div className="bureauespespfenacompte__cadre-17">
                <p className="bureauespespfenacompte__accepte-1">{"Accepté"}</p>
              </div>
              <div className="bureauespespfenacompte__cadre-18">
                <p className="bureauespespfenacompte__acompte-132-500-fcfa-1"><span style={{color: "#1c1220", fontWeight: 400, fontSize: 16}}>{"Acompte"}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 16}}>{" · 132 500 FCFA"}</span></p>
                <p className="bureauespespfenacompte__a-payer-1">{"À payer"}</p>
              </div>
              <div className="bureauespespfenacompte__cadre-19">
                <p className="bureauespespfenacompte__solde-132-500-fcfa-1"><span style={{color: "#1c1220", fontWeight: 400, fontSize: 16}}>{"Solde"}</span><span style={{color: "#6b6272", fontWeight: 400, fontSize: 16}}>{" · 132 500 FCFA"}</span></p>
                <p className="bureauespespfenacompte__a-venir-1">{"À venir"}</p>
              </div>
            </div>
            <div className="bureauespespfenacompte__cadre-20">
              <Link className="bureauespespfenacompte__documents-2" to="/mon-espace/documents">{"Documents"}</Link>
              <div className="bureauespespfenacompte__cadre-21">
                <div className="bureauespespfenacompte__cadre-22" />
                <p className="bureauespespfenacompte__devis-accepte-1">{"Devis accepté"}</p>
                <p className="bureauespespfenacompte__pdf-1">{"PDF"}</p>
                <p className="bureauespespfenacompte__x-1">{"→"}</p>
              </div>
              <div className="bureauespespfenacompte__cadre-23">
                <div className="bureauespespfenacompte__cadre-24" />
                <p className="bureauespespfenacompte__maquettes-mobiles-1">{"Maquettes mobiles"}</p>
                <p className="bureauespespfenacompte__figma-1">{"FIGMA"}</p>
                <p className="bureauespespfenacompte__x-2">{"→"}</p>
              </div>
              <div className="bureauespespfenacompte__cadre-25">
                <div className="bureauespespfenacompte__cadre-26" />
                <p className="bureauespespfenacompte__brief-du-projet-1">{"Brief du projet"}</p>
                <p className="bureauespespfenacompte__pdf-2">{"PDF"}</p>
                <p className="bureauespespfenacompte__x-3">{"→"}</p>
              </div>
              <div className="bureauespespfenacompte__cadre-27">
                <div className="bureauespespfenacompte__cadre-28" />
                <p className="bureauespespfenacompte__facture-d-acompte-1">{"Facture d’acompte"}</p>
                <p className="bureauespespfenacompte__pdf-3">{"PDF"}</p>
                <p className="bureauespespfenacompte__x-4">{"→"}</p>
              </div>
              <p className="bureauespespfenacompte__4-fichiers-a-consulter-1">{"4 fichiers à consulter"}</p>
            </div>
            <div className="bureauespespfenacompte__cadre-29">
              <Link className="bureauespespfenacompte__historique-2" to="/mon-espace/historique">{"Historique"}</Link>
              <div className="bureauespespfenacompte__cadre-30" />
              <p className="bureauespespfenacompte__prochaine-etape-1">{"Prochaine étape"}</p>
              <p className="bureauespespfenacompte__a-venir-2">{"À venir"}</p>
              <div className="bureauespespfenacompte__cadre-31" />
              <p className="bureauespespfenacompte__maquettes-mobiles-envoyees-1">{"Maquettes mobiles envoyées"}</p>
              <p className="bureauespespfenacompte__hier-16-h-20-1">{"Hier, 16 h 20"}</p>
              <div className="bureauespespfenacompte__cadre-32" />
              <p className="bureauespespfenacompte__devis-accepte-2">{"Devis accepté"}</p>
              <p className="bureauespespfenacompte__3-decembre-1">{"3 décembre"}</p>
              <div className="bureauespespfenacompte__cadre-33" />
              <p className="bureauespespfenacompte__demande-recue-1">{"Demande reçue"}</p>
              <p className="bureauespespfenacompte__1-decembre-1">{"1 décembre"}</p>
            </div>
            <div className="bureauespespfenacompte__cadre-34">
              <div className="bureauespespfenacompte__cadre-35">
                <h2 className="bureauespespfenacompte__payer-l-acompte-du-projet-1">{"Payer l’acompte du projet"}</h2>
                <p className="bureauespespfenacompte__votre-projet-demarre-une-foi-2">{"Votre projet démarre une fois l’acompte réglé."}</p>
                <p className="bureauespespfenacompte__simulation-aucun-paiement-re-1">{"Simulation : aucun paiement réel."}</p>
                <Link className="bureauespespfenacompte__cadre-36" to="/mon-espace/etat/maquettes" onClick={() => { ecrire("etat", "maquettes") }}>
                  <span className="bureauespespfenacompte__payer-l-acompte-2">{"Payer l’acompte"}</span>
                </Link>
                <Link className="bureauespespfenacompte__cadre-37" to="/mon-espace/etat/acompte">
                  <span className="bureauespespfenacompte__plus-tard-1">{"Plus tard"}</span>
                </Link>
              </div>
            </div>
            <div className="bureauespespfenacompte__cadre-38">
              <Link className="bureauespespfenacompte__une-question-ecrivez-nous-su-1" to="/aide">{"Une question ? Écrivez-nous sur WhatsApp."}</Link>
              <div className="bureauespespfenacompte__cadre-39">
                <p className="bureauespespfenacompte__x-5">{"→"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
