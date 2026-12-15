import './Bouton.css'

export default function Bouton({ className, children, onClick, inactif = false, contour = false, blanc = false, encre = false }) {
  return (
    inactif ? (
      <button className={'bouton__boutonracine-2' + (className ? ' ' + className : '')} type="button" disabled aria-disabled="true">
        <p className="bouton__libelle-2">{children}</p>
      </button>
    ) : contour ? (
      <button className={'bouton__boutonracine-3' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <p className="bouton__libelle-3">{children}</p>
      </button>
    ) : blanc ? (
      <button className={'bouton__boutonracine-4' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <p className="bouton__libelle-4">{children}</p>
      </button>
    ) : encre ? (
      <button className={'bouton__boutonracine-5' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <p className="bouton__libelle-5">{children}</p>
      </button>
    ) : (
      <button className={'bouton__boutonracine-1' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <p className="bouton__libelle-1">{children}</p>
      </button>
    )
  )
}
