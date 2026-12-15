import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './BarreHaut.css'

export default function BarreHaut({ className, onRetour, onAide }) {
  return (
      <div className={'barrehaut__barre-du-haut-1' + (className ? ' ' + className : '')}>
        <button className="barrehaut__retour-1" type="button" onClick={onRetour}>
          <img className="barrehaut__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="barrehaut__retour-2">{"Retour"}</p>
        </button>
        <button className="barrehaut__quitter-1" type="button" onClick={onAide}>
          <p className="barrehaut__quitter-2">{"Aide"}</p>
        </button>
      </div>
  )
}
