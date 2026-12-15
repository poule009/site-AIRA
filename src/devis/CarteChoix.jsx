import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import './CarteChoix.css'

export default function CarteChoix({ className, titre, detail, onClick }) {
  return (
      <button className={'cartechoix__carte-choix-1' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <div className="cartechoix__bloc-1">
          <h3 className="cartechoix__titre-1">{titre}</h3>
          <p className="cartechoix__detail-1">{detail}</p>
        </div>
        <img className="cartechoix__icone-1" src={svg64592f20} alt="" aria-hidden="true" />
      </button>
  )
}
