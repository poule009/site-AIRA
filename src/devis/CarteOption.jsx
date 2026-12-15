import './CarteOption.css'

export default function CarteOption({ className, titre, prix, note, actif, onBascule }) {
  return (
    actif ? (
      <div className={'carteoption__carte-1' + (className ? ' ' + className : '')} role="switch" aria-checked={actif} tabIndex={0} onClick={onBascule} onKeyDown={(e) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), onBascule())}>
        <div className="carteoption__rangee-1">
          <div className="carteoption__bloc-1">
            <p className="carteoption__option-1">{titre}</p>
            <p className="carteoption__prix-1">{prix}</p>
          </div>
          <div className="carteoption__interrupteur-1">
            <div className="carteoption__pastille-1" />
          </div>
        </div>
        <p className="carteoption__note-1">{note}</p>
      </div>
    ) : (
      <div className={'carteoption__carte-2' + (className ? ' ' + className : '')} role="switch" aria-checked={actif} tabIndex={0} onClick={onBascule} onKeyDown={(e) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), onBascule())}>
        <div className="carteoption__rangee-2">
          <div className="carteoption__bloc-2">
            <p className="carteoption__option-2">{titre}</p>
            <p className="carteoption__prix-2">{prix}</p>
          </div>
          <div className="carteoption__interrupteur-2">
            <div className="carteoption__pastille-2" />
          </div>
        </div>
        <p className="carteoption__note-2">{note}</p>
      </div>
    )
  )
}
