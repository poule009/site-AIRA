import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FiltreLiquide from '../travaux/FiltreLiquide.jsx'
import useDeplacement from '../travaux/useDeplacement.js'
import { TYPES, optionsFiltre, filtreDepuisAdresse, retenu } from '../travaux/projets.js'
import img067f4c from '../assets/img/067f4cf2cb.webp'
import img1674f3 from '../assets/img/1674f3053d.webp'
import img19bfd5 from '../assets/img/19bfd5481f.webp'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img32a078 from '../assets/img/32a078127b.webp'
import img376860 from '../assets/img/3768609ee9.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img8fea62 from '../assets/img/8fea62dd96.webp'
import imga1499c from '../assets/img/a1499c79f3.webp'
import imge1ec4a from '../assets/img/e1ec4af1f9.webp'
import imgff7442 from '../assets/img/ff7442b3f1.webp'
import svg2c4c56f0 from '../assets/svg/vector-2c4c56f0.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import './Travaux.css'
import './Travaux-liste.css'

export default function Travaux() {
  const { pathname } = useLocation()
  const [choix, setChoix] = useState(() => filtreDepuisAdresse(pathname))
  const [zone, memoriser] = useDeplacement(choix)

  // le filtre se colle juste sous la barre « AIRA / Menu »
  const [barre, setBarre] = useState(80)
  useEffect(() => {
    const entete = document.querySelector('[class*="header__en-tete-site"]')
    if (entete) setBarre(entete.offsetHeight)
  }, [])

  const choisir = (cle) => {
    if (cle === choix) return
    memoriser()
    setChoix(cle)
    // si on est plus bas dans la liste, on remonte voir les projets choisis
    const haut = zone.current.getBoundingClientRect().top
    if (haut < 0) window.scrollTo({ top: window.scrollY + haut - barre, behavior: 'smooth' })
  }

  // les projets choisis passent devant, les autres restent en dessous, en gris
  const place = (cle) => ({ 'data-carte': true, 'data-gris': retenu(choix, TYPES[cle]) ? undefined : true, style: { order: retenu(choix, TYPES[cle]) ? 1 : 3 } })

  return (
    <main className="travaux__racine">
      <div className="travaux__section-1">
        <p className="travaux__travaux-1">{"Travaux"}</p>
        <h1 className="travaux__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</h1>
      </div>
      <div className="travaux__section-2" ref={zone} style={{ '--tv-haut': barre + 'px' }}>
        <div className="tv-colle">
          <FiltreLiquide variante="clair" options={optionsFiltre()} choix={choix} onChoix={choisir} />
        </div>
        {choix !== 'tous' && <p className="tv-autres" style={{ order: 2 }}>Les autres projets</p>}
        <Link className="travaux__projet-jang-ia-1" to="/travaux/jang-ia" {...place('jang')}>
          <div className="travaux__visuels-1">
            <img className="travaux__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
            <img className="travaux__ecran-jang-carte-1" src={img376860} alt="Écran jang carte" />
            <img className="travaux__ecran-jang-cours-1" src={imgff7442} alt="Écran jang cours" />
          </div>
          <div className="travaux__bloc-1">
            <div className="travaux__rangee-1">
              <span className="travaux__application-mobile-1">{"Application mobile"}</span>
              <span className="travaux__2026-1">{"2026"}</span>
            </div>
            <span className="travaux__jang-ia-1">{"Jàng IA"}</span>
            <span className="travaux__une-application-pour-les-adu-1">{"Une application pour les adultes, de la première leçon à l’espace des formateurs."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
        <Link className="travaux__projet-ker-1" to="/travaux/ker" {...place('ker')}>
          <div className="travaux__visuels-2">
            <img className="travaux__ecran-ker-bienvenue-1" src={img7e18b1} alt="Écran ker bienvenue" />
            <img className="travaux__ecran-ker-produit-1" src={img8fea62} alt="Écran ker produit" />
          </div>
          <div className="travaux__bloc-2">
            <div className="travaux__rangee-4">
              <span className="travaux__concept-ui-1">{"Concept UI"}</span>
              <span className="travaux__2026-2">{"2026"}</span>
            </div>
            <span className="travaux__ker-1">{"Kër"}</span>
            <span className="travaux__un-concept-d-application-mob-1">{"Un concept d’application mobile, du catalogue au panier."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
        <Link className="travaux__projet-wer-1" to="/travaux/wer" {...place('wer')}>
          <div className="travaux__visuels-3">
            <img className="travaux__ecran-werd-1" src={img067f4c} alt="Écran werD" />
          </div>
          <div className="travaux__bloc-3">
            <div className="travaux__rangee-7">
              <span className="travaux__site-web-1">{"Site web"}</span>
              <span className="travaux__2026-3">{"2026"}</span>
            </div>
            <span className="travaux__wer-1">{"Wér"}</span>
            <span className="travaux__le-site-d-un-cabinet-de-sant-1">{"Le site d’un cabinet de santé, de la présentation à la prise de rendez-vous."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
        <Link className="travaux__projet-yoon-1" to="/travaux/yoon" {...place('yoon')}>
          <div className="travaux__visuels-4">
            <img className="travaux__ecran-yoon1-1" src={img32a078} alt="Écran yoon1" />
            <img className="travaux__ecran-yoon2-1" src={imga1499c} alt="Écran yoon2" />
          </div>
          <div className="travaux__bloc-4">
            <div className="travaux__rangee-10">
              <span className="travaux__application-mobile-2">{"Application mobile"}</span>
              <span className="travaux__2026-4">{"2026"}</span>
            </div>
            <span className="travaux__yoon-1">{"Yoon"}</span>
            <span className="travaux__une-application-de-suivi-de--1">{"Une application de suivi de livraison, de la commande à la réception."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
        <Link className="travaux__projet-ndawal-1" to="/travaux/ndawal" {...place('ndawal')}>
          <div className="travaux__visuels-5">
            <img className="travaux__ecran-ndawald-1" src={img19bfd5} alt="Écran ndawalD" />
          </div>
          <div className="travaux__bloc-5">
            <div className="travaux__rangee-13">
              <span className="travaux__site-web-2">{"Site web"}</span>
              <span className="travaux__2026-5">{"2026"}</span>
            </div>
            <span className="travaux__ndawal-1">{"Ndawal"}</span>
            <span className="travaux__le-site-d-un-restaurant-de-l-1">{"Le site d’un restaurant, de la découverte du menu à la réservation."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
        <Link className="travaux__projet-natt-1" to="/travaux/natt" {...place('natt')}>
          <div className="travaux__visuels-6">
            <img className="travaux__ecran-natt1-1" src={imge1ec4a} alt="Écran natt1" />
            <img className="travaux__ecran-natt2-1" src={img1674f3} alt="Écran natt2" />
          </div>
          <div className="travaux__bloc-6">
            <div className="travaux__rangee-16">
              <span className="travaux__application-mobile-3">{"Application mobile"}</span>
              <span className="travaux__2026-6">{"2026"}</span>
            </div>
            <span className="travaux__natt-1">{"Natt"}</span>
            <span className="travaux__une-application-de-tontine-d-1">{"Une application de tontine, de la création du groupe au suivi des cotisations."}</span>
            <span className="tv-voir">Voir le projet</span>
          </div>
        </Link>
      </div>
      <div className="travaux__section-3">
        <h2 className="travaux__de-votre-idee-a-la-decision-1">{"De votre idée à la décision."}</h2>
        <div className="travaux__espace-7" aria-hidden="true" />
        <div className="travaux__parcours-1">
          <div className="travaux__bloc-7">
            <div className="travaux__rangee-19">
              <h3 className="travaux__vous-expliquez-1">{"Vous expliquez"}</h3>
            </div>
            <div className="travaux__rangee-20">
              <h3 className="travaux__vous-recevez-un-devis-1">{"Vous recevez un devis"}</h3>
            </div>
            <div className="travaux__rangee-21">
              <h3 className="travaux__des-utilisateurs-testent-1">{"Des utilisateurs testent"}</h3>
            </div>
            <div className="travaux__rangee-22">
              <h3 className="travaux__vous-decidez-1">{"Vous décidez"}</h3>
            </div>
          </div>
          <div className="travaux__vague-verticale-1">
            <img className="travaux__vector-1" src={svg2c4c56f0} alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="travaux__section-4">
        <h2 className="travaux__votre-design-selon-votre-bud-1">{"Votre design selon votre budget."}</h2>
        <div className="travaux__espace-8" aria-hidden="true" />
        <Link className="travaux__calculer-un-prix-1" to="/devis">
          <span className="travaux__calculer-un-prix-2">{"Calculer un prix"}</span>
          <img className="travaux__icone-7" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
        <Link className="travaux__audit-ux-express-1" to="/audit">
          <span className="travaux__audit-ux-express-2">{"Audit UX express"}</span>
          <img className="travaux__icone-8" src={svg64592f20} alt="" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
