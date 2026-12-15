import './ChoixLigne.css'

export default function ChoixLigne({ className, libelle, selectionne, onClick }) {
  return (
    selectionne ? (
      <button className={'choixligne__ligne-1' + (className ? ' ' + className : '')} type="button" role="radio" aria-checked={selectionne} onClick={onClick}>
        <p className="choixligne__l-lib-1">{libelle}</p>
        <p className="choixligne__l-coche-1">{selectionne ? '✓' : ' '}</p>
      </button>
    ) : (
      <button className={'choixligne__ligne-2' + (className ? ' ' + className : '')} type="button" role="radio" aria-checked={selectionne} onClick={onClick}>
        <p className="choixligne__l-lib-2">{libelle}</p>
        <p className="choixligne__l-coche-2">{selectionne ? '✓' : ' '}</p>
      </button>
    )
  )
}
