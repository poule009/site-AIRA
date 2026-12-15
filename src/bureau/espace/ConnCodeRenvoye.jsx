import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './ConnCodeRenvoye.css'

export default function BureauEspConnCodeRenvoye() {
  return (
    <Bureau hauteur={900}>
      <div className="bureauespconncoderenvoye__racine">
        <div className="bureauespconncoderenvoye__icone-aira-1">
          <div className="bureauespconncoderenvoye__group-1">
            <img className="bureauespconncoderenvoye__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauespconncoderenvoye__group-2">
              <img className="bureauespconncoderenvoye__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauespconncoderenvoye__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
        <span className="bureauespconncoderenvoye__aira-1">{"AIRA"}</span>
        <p className="bureauespconncoderenvoye__offres-1">{"Offres"}</p>
        <p className="bureauespconncoderenvoye__travaux-1">{"Travaux"}</p>
        <p className="bureauespconncoderenvoye__a-propos-1">{"À propos"}</p>
        <p className="bureauespconncoderenvoye__mon-espace-1">{"Mon espace"}</p>
        <div className="bureauespconncoderenvoye__cadre-1">
          <p className="bureauespconncoderenvoye__demarrer-mon-projet-1">{"Démarrer mon projet"}</p>
        </div>
        <div className="bureauespconncoderenvoye__section-1-1">
          <div className="bureauespconncoderenvoye__cadre-2">
            <h2 className="bureauespconncoderenvoye__votre-code-1">{"Votre code."}</h2>
            <div className="bureauespconncoderenvoye__cadre-3">
              <Link className="bureauespconncoderenvoye__retour-1" to="/connexion">{"‹ Retour"}</Link>
              <p className="bureauespconncoderenvoye__envoye-sur-whatsapp-au-1">{"Envoyé sur WhatsApp au"}</p>
              <p className="bureauespconncoderenvoye__77-67-1">{"77 ••• •• 67"}</p>
              <div className="bureauespconncoderenvoye__cadre-4">
                <p className="bureauespconncoderenvoye__x-1">{"•"}</p>
              </div>
              <div className="bureauespconncoderenvoye__cadre-5">
                <p className="bureauespconncoderenvoye__x-2">{"•"}</p>
              </div>
              <div className="bureauespconncoderenvoye__cadre-6">
                <p className="bureauespconncoderenvoye__x-3">{"•"}</p>
              </div>
              <div className="bureauespconncoderenvoye__cadre-7">
                <p className="bureauespconncoderenvoye__x-4">{"•"}</p>
              </div>
              <div className="bureauespconncoderenvoye__cadre-8">
                <p className="bureauespconncoderenvoye__x-5">{"•"}</p>
              </div>
              <div className="bureauespconncoderenvoye__cadre-9">
                <p className="bureauespconncoderenvoye__x-6">{"•"}</p>
              </div>
              <p className="bureauespconncoderenvoye__nouveau-code-envoye-1">{"Nouveau code envoyé."}</p>
              <Link className="bureauespconncoderenvoye__cadre-10" to="/mon-espace">
                <span className="bureauespconncoderenvoye__entrer-1">{"Entrer"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Bureau>
  )
}
