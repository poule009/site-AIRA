import svg53111eb4 from '../assets/svg/icone-53111eb4.svg'
import svg63d223c0 from '../assets/svg/icone-63d223c0.svg'
import svg95120c18 from '../assets/svg/vague-95120c18.svg'
import svgcd88babc from '../assets/svg/icone-cd88babc.svg'
import './AttenteIASite.css'

export default function AttenteIASite() {
  return (
    <main role="status" aria-live="polite" className="attenteiasite__racine">
      <img className="attenteiasite__vague-1" src={svg95120c18} alt="" aria-hidden="true" />
      <div className="attenteiasite__espace-1" aria-hidden="true" />
      <h2 className="attenteiasite__l-ia-prepare-votre-liste-1">{"L’IA prépare"}<br />{"votre liste."}</h2>
      <div className="attenteiasite__espace-2" aria-hidden="true" />
      <div className="attenteiasite__bloc-1">
        <div className="attenteiasite__rangee-1">
          <img className="attenteiasite__icone-1" src={svgcd88babc} alt="" aria-hidden="true" />
          <p className="attenteiasite__lecture-de-votre-description-1">{"Lecture de votre description"}</p>
        </div>
        <div className="attenteiasite__rangee-2">
          <img className="attenteiasite__icone-2" src={svg63d223c0} alt="" aria-hidden="true" />
          <p className="attenteiasite__recherche-des-pages-utiles-1">{"Recherche des pages utiles"}</p>
        </div>
        <div className="attenteiasite__rangee-3">
          <img className="attenteiasite__icone-3" src={svg53111eb4} alt="" aria-hidden="true" />
          <p className="attenteiasite__preparation-de-la-liste-1">{"Préparation de la liste"}</p>
        </div>
      </div>
    </main>
  )
}
