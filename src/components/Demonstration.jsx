import { useState } from 'react'
import svgff3613b5 from '../assets/svg/vague-ff3613b5.svg'
import './Demonstration.css'

export default function Demonstration({ className }) {
  const [vue, setVue] = useState('avant')
  return (
    vue === 'avant' ? (
        <div className={'demonstration__vue-avant-1' + (className ? ' ' + className : '')}>
          <div className="demonstration__avant-ou-apres-1">
            <button className="demonstration__avant-1" type="button" role="tab" aria-selected={vue === 'avant'} onClick={() => setVue('avant')}>
              <p className="demonstration__avant-2">{"Avant"}</p>
            </button>
            <button className="demonstration__apres-1" type="button" role="tab" aria-selected={vue === 'apres'} onClick={() => setVue('apres')}>
              <p className="demonstration__apres-2">{"Après"}</p>
            </button>
          </div>
          <div className="demonstration__espace-1" aria-hidden="true" />
          <div className="demonstration__exemple-de-reservation-1">
            <p className="demonstration__choisir-un-creneau-1">{"Choisir un créneau"}</p>
            <div className="demonstration__rangee-1">
              <div className="demonstration__jour-14-1">
                <p className="demonstration__lun-1">{"Lun."}</p>
                <p className="demonstration__14-1">{"14"}</p>
              </div>
              <div className="demonstration__jour-15-1">
                <p className="demonstration__mar-1">{"Mar."}</p>
                <p className="demonstration__15-1">{"15"}</p>
              </div>
              <div className="demonstration__jour-16-1">
                <p className="demonstration__mer-1">{"Mer."}</p>
                <p className="demonstration__16-1">{"16"}</p>
              </div>
              <div className="demonstration__jour-17-1">
                <p className="demonstration__jeu-1">{"Jeu."}</p>
                <p className="demonstration__17-1">{"17"}</p>
              </div>
            </div>
            <div className="demonstration__rangee-2">
              <div className="demonstration__heure-09-00-1">
                <p className="demonstration__09-00-1">{"09:00"}</p>
              </div>
              <div className="demonstration__heure-10-30-1">
                <p className="demonstration__10-30-1">{"10:30"}</p>
              </div>
            </div>
            <div className="demonstration__rangee-3">
              <div className="demonstration__heure-14-00-1">
                <p className="demonstration__14-00-1">{"14:00"}</p>
              </div>
              <div className="demonstration__heure-16-30-1">
                <p className="demonstration__16-30-1">{"16:30"}</p>
              </div>
            </div>
            <div className="demonstration__espace-2" aria-hidden="true" />
            <div className="demonstration__bouton-cache-1">
              <p className="demonstration__continuer-1">{"continuer"}</p>
              <img className="demonstration__vague-1" src={svgff3613b5} alt="" aria-hidden="true" />
            </div>
          </div>
          <div className="demonstration__espace-3" aria-hidden="true" />
          <p className="demonstration__3-testeurs-sur-5-sont-bloque-1">{"3 testeurs sur 5 sont bloqués."}</p>
          <p className="demonstration__exemple-1">{"Exemple"}</p>
        </div>
    ) : (
        <div className={'demonstration__vue-apres-1' + (className ? ' ' + className : '')}>
          <div className="demonstration__avant-ou-apres-2">
            <button className="demonstration__avant-3" type="button" role="tab" aria-selected={vue === 'avant'} onClick={() => setVue('avant')}>
              <p className="demonstration__avant-4">{"Avant"}</p>
            </button>
            <button className="demonstration__apres-3" type="button" role="tab" aria-selected={vue === 'apres'} onClick={() => setVue('apres')}>
              <p className="demonstration__apres-4">{"Après"}</p>
            </button>
          </div>
          <div className="demonstration__espace-4" aria-hidden="true" />
          <div className="demonstration__exemple-de-reservation-2">
            <p className="demonstration__choisir-un-creneau-2">{"Choisir un créneau"}</p>
            <div className="demonstration__rangee-4">
              <div className="demonstration__jour-14-2">
                <p className="demonstration__lun-2">{"Lun."}</p>
                <p className="demonstration__14-2">{"14"}</p>
              </div>
              <div className="demonstration__jour-15-2">
                <p className="demonstration__mar-2">{"Mar."}</p>
                <p className="demonstration__15-2">{"15"}</p>
              </div>
              <div className="demonstration__jour-16-2">
                <p className="demonstration__mer-2">{"Mer."}</p>
                <p className="demonstration__16-2">{"16"}</p>
              </div>
              <div className="demonstration__jour-17-2">
                <p className="demonstration__jeu-2">{"Jeu."}</p>
                <p className="demonstration__17-2">{"17"}</p>
              </div>
            </div>
            <div className="demonstration__rangee-5">
              <div className="demonstration__heure-09-00-2">
                <p className="demonstration__09-00-2">{"09:00"}</p>
              </div>
              <div className="demonstration__heure-10-30-2">
                <p className="demonstration__10-30-2">{"10:30"}</p>
              </div>
            </div>
            <div className="demonstration__rangee-6">
              <div className="demonstration__heure-14-00-2">
                <p className="demonstration__14-00-2">{"14:00"}</p>
              </div>
              <div className="demonstration__heure-16-30-2">
                <p className="demonstration__16-30-2">{"16:30"}</p>
              </div>
            </div>
            <div className="demonstration__espace-5" aria-hidden="true" />
            <div className="demonstration__continuer-2">
              <p className="demonstration__bouton-1">{"Continuer"}</p>
            </div>
          </div>
          <div className="demonstration__espace-6" aria-hidden="true" />
          <p className="demonstration__le-bouton-se-voit-1">{"Le bouton se voit."}</p>
          <p className="demonstration__exemple-2">{"Exemple"}</p>
        </div>
    )
  )
}
