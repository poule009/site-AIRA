import svg20425797 from '../assets/svg/icone-20425797.svg'
import svg534733f1 from '../assets/svg/icone-534733f1.svg'
import svg663479af from '../assets/svg/vague-663479af.svg'
import svge84243f4 from '../assets/svg/icone-e84243f4.svg'
import './AttenteIAApp.css'

export default function AttenteIAApp() {
  return (
    <main role="status" aria-live="polite" className="attenteiaapp__racine">
      <img className="attenteiaapp__vague-1" src={svg663479af} alt="" aria-hidden="true" />
      <div className="attenteiaapp__espace-1" aria-hidden="true" />
      <h2 className="attenteiaapp__l-ia-prepare-votre-liste-1">{"L’IA prépare"}<br />{"votre liste."}</h2>
      <div className="attenteiaapp__espace-2" aria-hidden="true" />
      <div className="attenteiaapp__bloc-1">
        <div className="attenteiaapp__rangee-1">
          <img className="attenteiaapp__icone-1" src={svge84243f4} alt="" aria-hidden="true" />
          <p className="attenteiaapp__lecture-de-votre-description-1">{"Lecture de votre description"}</p>
        </div>
        <div className="attenteiaapp__rangee-2">
          <img className="attenteiaapp__icone-2" src={svg20425797} alt="" aria-hidden="true" />
          <p className="attenteiaapp__recherche-des-ecrans-utiles-1">{"Recherche des écrans utiles"}</p>
        </div>
        <div className="attenteiaapp__rangee-3">
          <img className="attenteiaapp__icone-3" src={svg534733f1} alt="" aria-hidden="true" />
          <p className="attenteiaapp__preparation-de-la-liste-1">{"Préparation de la liste"}</p>
        </div>
      </div>
    </main>
  )
}
