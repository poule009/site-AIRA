import './CartePage.css'

export default function CartePage({ className, nom, prix, actif, onClick }) {
  return (
    actif ? (
      <button className={'cartepage__carte-1' + (className ? ' ' + className : '')} type="button" onClick={onClick} aria-pressed={actif}>
        <div className="cartepage__texte-1">
          <p className="cartepage__nom-1">{nom}</p>
          <p className="cartepage__prix-1">{prix}</p>
        </div>
        <div className="cartepage__marque-1">
          <p className="cartepage__marque-2">{actif ? "✓" : "+"}</p>
        </div>
      </button>
    ) : (
      <button className={'cartepage__carte-2' + (className ? ' ' + className : '')} type="button" onClick={onClick} aria-pressed={actif}>
        <div className="cartepage__texte-2">
          <p className="cartepage__nom-2">{nom}</p>
          <p className="cartepage__prix-2">{prix}</p>
        </div>
        <div className="cartepage__marque-3">
          <p className="cartepage__marque-4">{actif ? "✓" : "+"}</p>
        </div>
      </button>
    )
  )
}
