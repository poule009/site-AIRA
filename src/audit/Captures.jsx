import './Captures.css'

export default function Captures({ className, nombre, onClick }) {
  return (
    nombre === 0 ? (
      <button className={'captures__zone-1' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <div className="captures__plus-1">
          <h3 className="captures__x-1">{"+"}</h3>
        </div>
        <p className="captures__ajouter-des-captures-d-ecran-1">{"Ajouter des captures d’écran"}</p>
        <p className="captures__touchez-ici-pour-choisir-des-1">{"Touchez ici pour choisir des images"}</p>
      </button>
    ) : (
      <button className={'captures__zone-2' + (className ? ' ' + className : '')} type="button" onClick={onClick}>
        <div className="captures__miniatures-1">
          <div className="captures__miniature-1">
            <div className="captures__rectangle-1" />
            <div className="captures__rectangle-2" />
            <div className="captures__espace-1" aria-hidden="true" />
            <div className="captures__rectangle-3" />
          </div>
          {nombre > 1 && (
            <div className="captures__miniature-2">
              <div className="captures__rectangle-4" />
              <div className="captures__rectangle-5" />
              <div className="captures__espace-2" aria-hidden="true" />
              <div className="captures__rectangle-6" />
            </div>
          )}
        </div>
        <p className="captures__z-compte-1">{nombre} {nombre > 1 ? 'captures ajoutées' : 'capture ajoutée'}</p>
        <p className="captures__touchez-pour-les-retirer-1">{"Touchez pour les retirer"}</p>
      </button>
    )
  )
}
