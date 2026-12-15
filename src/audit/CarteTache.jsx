import './CarteTache.css'

export default function CarteTache({ className, titre, detail, selectionne, onClick }) {
  return (
    selectionne ? (
      <button className={'cartetache__carte-1' + (className ? ' ' + className : '')} type="button" aria-pressed={selectionne} onClick={onClick}>
        <p className="cartetache__t-titre-1">{titre}{selectionne ? '  ✓' : ''}</p>
        <p className="cartetache__t-detail-1">{detail}</p>
      </button>
    ) : (
      <button className={'cartetache__carte-2' + (className ? ' ' + className : '')} type="button" aria-pressed={selectionne} onClick={onClick}>
        <p className="cartetache__t-titre-2">{titre}{selectionne ? '  ✓' : ''}</p>
        <p className="cartetache__t-detail-2">{detail}</p>
      </button>
    )
  )
}
