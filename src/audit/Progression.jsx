import svg42a03945 from '../assets/svg/vague-42a03945.svg'
import svg78e74b15 from '../assets/svg/vague-78e74b15.svg'
import './Progression.css'

export default function Progression({ etape = 1 }) {
  return (
    etape === 1 ? (
      <div className="progression__progression-1" role="progressbar" aria-valuemin={1} aria-valuemax={2} aria-valuenow={etape}>
        <img className="progression__vague-1" src={svg42a03945} alt="" aria-hidden="true" />
        <p className="progression__etape-1">{"Étape 1 sur 2"}</p>
      </div>
    ) : (
      <div className="progression__progression-2" role="progressbar" aria-valuemin={1} aria-valuemax={2} aria-valuenow={etape}>
        <img className="progression__vague-2" src={svg78e74b15} alt="" aria-hidden="true" />
        <p className="progression__etape-2">{"Étape 2 sur 2"}</p>
      </div>
    )
  )
}
