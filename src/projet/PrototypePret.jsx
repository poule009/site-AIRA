import { useNavigate } from 'react-router-dom'
import Bouton from '../devis/Bouton.jsx'
import { ouvrirWhatsApp } from '../devis/whatsapp.js'
import svg1a6037f6 from '../assets/svg/icone-1a6037f6.svg'
import svg1fec4d38 from '../assets/svg/icone-1fec4d38.svg'
import svg53a636a5 from '../assets/svg/icone-53a636a5.svg'
import svg5ae8bfea from '../assets/svg/icone-5ae8bfea.svg'
import svge1d2517d from '../assets/svg/icone-e1d2517d.svg'
import './PrototypePret.css'
import { retourSur } from '../retour.js'

export default function PrototypePret() {
  const navigate = useNavigate()
  const retour = () => retourSur(navigate)
  return (
    <main className="prototypepret__racine">
      <div className="prototypepret__barre-du-haut-1">
        <p className="prototypepret__retour-1">{"Mon espace"}</p>
        <button className="prototypepret__quitter-1" type="button" onClick={() => navigate("/")}>
          <p className="prototypepret__quitter-2">{"Quitter"}</p>
        </button>
      </div>
      <div className="prototypepret__contenu-1">
        <h2 className="prototypepret__mon-projet-1">{"Mon projet."}</h2>
        <div className="prototypepret__espace-1" aria-hidden="true" />
        <div className="prototypepret__action-attendue-1">
          <div className="prototypepret__badge-1">
            <p className="prototypepret__a-vous-de-repondre-1">{"À vous de répondre"}</p>
          </div>
          <h3 className="prototypepret__votre-prototype-est-pret-1">{"Votre prototype est prêt."}</h3>
          <p className="prototypepret__essayez-le-puis-dites-ce-que-1">{"Essayez-le, puis dites ce que vous voulez retoucher."}</p>
          <Bouton className="prototypepret__bouton-1" onClick={() => navigate('/projet/prototype/ecrans')}>{"Voir le prototype"}</Bouton>
        </div>
        <div className="prototypepret__espace-2" aria-hidden="true" />
        <p className="prototypepret__les-etapes-1">{"Les étapes"}</p>
        <div className="prototypepret__espace-3" aria-hidden="true" />
        <div className="prototypepret__etapes-1">
          <div className="prototypepret__etape-de-suivi-1">
            <img className="prototypepret__icone-1" src={svge1d2517d} alt="" aria-hidden="true" />
            <p className="prototypepret__etape-1">{"Demande envoyée"}</p>
          </div>
          <div className="prototypepret__etape-de-suivi-2">
            <img className="prototypepret__icone-2" src={svg1fec4d38} alt="" aria-hidden="true" />
            <p className="prototypepret__etape-2">{"Prix confirmé"}</p>
          </div>
          <div className="prototypepret__etape-de-suivi-3">
            <img className="prototypepret__icone-3" src={svg1a6037f6} alt="" aria-hidden="true" />
            <p className="prototypepret__etape-3">{"Votre accord"}</p>
          </div>
          <div className="prototypepret__etape-de-suivi-4">
            <img className="prototypepret__icone-4" src={svg5ae8bfea} alt="" aria-hidden="true" />
            <p className="prototypepret__etape-4">{"Maquettes"}</p>
          </div>
          <div className="prototypepret__etape-de-suivi-5">
            <img className="prototypepret__icone-5" src={svg53a636a5} alt="" aria-hidden="true" />
            <p className="prototypepret__etape-5">{"Livraison"}</p>
          </div>
        </div>
        <div className="prototypepret__espace-flexible-1" />
        <button className="prototypepret__ecrire-au-designer-sur-whats-1" type="button" onClick={() => ouvrirWhatsApp("Bonjour, je viens de voir mon prototype AIRA.")}>
          <p className="prototypepret__ecrire-au-designer-sur-whats-2">{"Écrire au designer sur WhatsApp"}</p>
        </button>
      </div>
    </main>
  )
}
