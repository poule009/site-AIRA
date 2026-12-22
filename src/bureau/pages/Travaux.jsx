import { useLayoutEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FiltreLiquide from '../../travaux/FiltreLiquide.jsx'
import Mur from '../../travaux/Mur.jsx'
import useDeplacement from '../../travaux/useDeplacement.js'
import { optionsFiltre, filtreDepuisAdresse } from '../../travaux/projets.js'
import Bureau from '../Bureau.jsx'
import Sig from '../../signature/Sig.jsx'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg353bcd4b from '../../assets/svg/vague-pied-353bcd4b.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './Travaux.css'

export default function BureauTravaux() {
  const { pathname } = useLocation()
  const [choix, setChoix] = useState(() => filtreDepuisAdresse(pathname))
  const [zone, memoriser] = useDeplacement(choix)
  const [mur, setMur] = useState(1440)
  // la table s'agrandit ou rétrécit avec les cartes, et le bas de page suit
  useLayoutEffect(() => { setMur(zone.current.firstElementChild.offsetHeight) }, [choix])
  const ecart = mur - 1440
  const choisir = (cle) => { if (cle !== choix) { memoriser(); setChoix(cle) } }

  return (
    <Bureau hauteur={2610}>
      <div className="bureautravaux__racine" style={{ height: 2610 + ecart }}>
        <Link className="bureautravaux__icone-aira-1" to="/">
          <div className="bureautravaux__group-1">
            <img className="bureautravaux__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureautravaux__group-2">
              <img className="bureautravaux__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureautravaux__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </Link>
        <Link className="bureautravaux__aira-1" to="/">{"AIRA"}</Link>
        <Link className="bureautravaux__bouton-demarrer-mon-projet-1" to="/devis">
          <span className="bureautravaux__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
        </Link>
        <div className="bureautravaux__menu-1">
          <Link className="bureautravaux__offres-1" to="/offres">{"Offres"}</Link>
          <Link className="bureautravaux__travaux-1" to="/travaux">{"Travaux"}</Link>
          <Link className="bureautravaux__a-propos-1" to="/a-propos">{"À propos"}</Link>
          <Link className="bureautravaux__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
        </div>
        <p className="bureautravaux__travaux-6-projets-2026-1">{"Travaux · 6 projets · 2026"}</p>
        <h2 className="bureautravaux__sur-la-table-1">{"Sur la "}<Sig>{"table."}</Sig></h2>
        <p className="bureautravaux__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur pièces."}</p>
        <div className="bureautravaux__filtre-liquide">
          <FiltreLiquide variante="sombre" options={optionsFiltre()} choix={choix} onChoix={choisir} />
        </div>
        <div className="bureautravaux__cadre-table-1" style={{ height: mur + 28 }} />
        <div className="bureautravaux__table-lumineuse-1" ref={zone} style={{ height: mur }}>
          <Mur choix={choix} />
        </div>
        <div className="bureautravaux__bas" style={{ translate: `0 ${ecart}px` }}>
        <h2 className="bureautravaux__titre-pied-1">{"Votre projet,"}<br />{"prochain "}<Sig>{"tirage"}</Sig>{" ?"}</h2>
        <Link className="bureautravaux__bouton-demarrer-mon-projet-2" to="/devis">
          <span className="bureautravaux__demarrer-mon-projet-2">{"Démarrer mon projet"}</span>
        </Link>
        <div className="bureautravaux__bouton-whatsapp-1">
          <p className="bureautravaux__ecrire-sur-whatsapp-1">{"Écrire sur WhatsApp"}</p>
        </div>
        <div className="bureautravaux__filet-bas-1" />
        <Link className="bureautravaux__aira-2" to="/">{"AIRA"}</Link>
        <p className="bureautravaux__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
        <div className="bureautravaux__menu-pied-1">
          <Link className="bureautravaux__offres-2" to="/offres">{"Offres"}</Link>
          <Link className="bureautravaux__travaux-2" to="/travaux">{"Travaux"}</Link>
          <Link className="bureautravaux__a-propos-2" to="/a-propos">{"À propos"}</Link>
        </div>
        <img className="bureautravaux__vague-pied-1" src={svg353bcd4b} alt="" aria-hidden="true" />
        </div>
      </div>
    </Bureau>
  )
}
