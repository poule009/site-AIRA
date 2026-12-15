import { Link } from 'react-router-dom'
import img83e91b from '../assets/img/83e91be035.jpg'
import svg0019d0b8 from '../assets/svg/vector-0019d0b8.svg'
import svg3d1e9c81 from '../assets/svg/vector-3d1e9c81.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import svgcc6accde from '../assets/svg/vector-cc6accde.svg'
import './APropos.css'

export default function APropos() {
  return (
    <main className="apropos__racine">
      <div className="apropos__introduction-1">
        <h2 className="apropos__nous-sommes-aira-1">{"Nous sommes AIRA."}</h2>
        <div className="apropos__trait-en-vague-1">
          <img className="apropos__vector-1" src={svgcc6accde} alt="" aria-hidden="true" />
        </div>
        <div className="apropos__espace-1" aria-hidden="true" />
        <p className="apropos__l-equipe-design-externe-des--1">{"L’équipe design externe des agences tech au Sénégal."}</p>
        <div className="apropos__espace-2" aria-hidden="true" />
        <img className="apropos__photo-croquis-de-maquettes-1" src={img83e91b} alt="Photo · croquis de maquettes" />
      </div>
      <div className="apropos__vague-de-section-1">
        <img className="apropos__vector-2" src={svg3d1e9c81} alt="" aria-hidden="true" />
      </div>
      <div className="apropos__mission-1">
        <p className="apropos__notre-mission-1">{"Notre mission"}</p>
        <div className="apropos__espace-3" aria-hidden="true" />
        <h2 className="apropos__que-chaque-ecran-livre-soit--1">{"Que chaque écran livré soit clair pour celui qui l’utilise."}</h2>
        <div className="apropos__espace-4" aria-hidden="true" />
        <p className="apropos__vos-developpeurs-developpent-1">{"Vos développeurs développent. Nous dessinons les écrans de vos sites et de vos applications, à la demande et à prix fixe."}</p>
      </div>
      <div className="apropos__vague-de-section-2">
        <img className="apropos__vector-3" src={svg0019d0b8} alt="" aria-hidden="true" />
      </div>
      <div className="apropos__nos-principes-1">
        <h2 className="apropos__ce-qui-nous-guide-1">{"Ce qui nous guide."}</h2>
        <div className="apropos__la-clarte-d-abord-1">
          <p className="apropos__la-clarte-d-abord-2">{"La clarté d’abord"}</p>
          <p className="apropos__un-ecran-doit-se-comprendre--1">{"Un écran doit se comprendre sans explication."}</p>
        </div>
        <div className="apropos__le-test-quand-il-compte-1">
          <p className="apropos__le-test-quand-il-compte-2">{"Le test quand il compte"}</p>
          <p className="apropos__en-option-des-utilisateurs-m-1">{"En option, des utilisateurs montrent ce qui bloque."}</p>
        </div>
        <div className="apropos__aucune-surprise-sur-le-prix-1">
          <p className="apropos__aucune-surprise-sur-le-prix-2">{"Aucune surprise sur le prix"}</p>
          <p className="apropos__il-est-ferme-quand-vous-vali-1">{"Il est ferme quand vous validez. Un écran ajouté a son propre devis."}</p>
        </div>
      </div>
      <div className="apropos__pourquoi-aira-1">
        <h2 className="apropos__pourquoi-aira-2">{"Pourquoi AIRA."}</h2>
        <div className="apropos__espace-5" aria-hidden="true" />
        <p className="apropos__nous-avons-interroge-8-struc-1">{"Nous avons interrogé 8 structures. Dans 5 d’entre elles, les développeurs dessinent les écrans, et 6 corrigent des écrans après la livraison."}</p>
        <div className="apropos__espace-6" aria-hidden="true" />
        <p className="apropos__au-bout-de-ces-ecrans-il-y-a-1">{"Au bout de ces écrans, il y a du monde : le Sénégal compte 12,1 millions d’internautes."}</p>
        <div className="apropos__espace-7" aria-hidden="true" />
        <p className="apropos__questionnaire-aira-28-octobr-1">{"Questionnaire AIRA, 28 octobre au 5 novembre 2026, une tendance seulement. DataReportal, Digital 2027 : Sénégal, octobre 2026."}</p>
      </div>
      <div className="apropos__pour-continuer-1">
        <Link className="apropos__voir-nos-offres-1" to="/offres">
          <span className="apropos__voir-nos-offres-2">{"Voir nos offres"}</span>
          <img className="apropos__icone-1" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
        <Link className="apropos__voir-nos-travaux-1" to="/travaux">
          <span className="apropos__voir-nos-travaux-2">{"Voir nos travaux"}</span>
          <img className="apropos__icone-2" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
