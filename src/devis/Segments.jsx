import './Segments.css'

export default function Segments({ className, options, valeur, onChange }) {
  return (
      <div className={'segments__seg-1' + (className ? ' ' + className : '')} role="radiogroup">
      {options.map((o) =>
        o.valeur === valeur ? (
          <button className="segments__opt-1" key={o.valeur} type="button" role="radio" aria-checked={o.valeur === valeur} onClick={() => onChange(o.valeur)}>
            <p className="segments__lib-1">{o.libelle}</p>
          </button>
        ) : (
          <button className="segments__opt-2" key={o.valeur} type="button" role="radio" aria-checked={o.valeur === valeur} onClick={() => onChange(o.valeur)}>
            <p className="segments__lib-2">{o.libelle}</p>
          </button>
        ),
      )}
      </div>
  )
}
