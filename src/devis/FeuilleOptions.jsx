import { useState } from 'react'
import Bouton from './Bouton.jsx'
import CarteOption from './CarteOption.jsx'
import './FeuilleOptions.css'

export default function FeuilleOptions({ onFermer, onAppliquer, optionsInitiales, base }) {
  const titre = 'Options'
  const [brouillon, setBrouillon] = useState(optionsInitiales)
  const bascule = (k) => setBrouillon((b) => ({ ...b, [k]: !b[k] }))
  const total = new Intl.NumberFormat('fr-FR').format(base + (brouillon.tests ? 160000 : 0)).replace(/\u202f|\u00a0/g, ' ')
  const appliquer = () => onAppliquer(brouillon)
  return (
    <div className="feuilleoptions__racine" role="dialog" aria-modal="true" aria-label={titre}>
        <button className="feuilleoptions__voile-1" type="button" aria-label="Fermer" onClick={onFermer} tabIndex={-1} />
        <div className="feuilleoptions__panneau-1">
          <h2 className="feuilleoptions__options-1">{"Options"}</h2>
          <div className="feuilleoptions__espace-1" aria-hidden="true" />
          <div className="feuilleoptions__bloc-1">
            <CarteOption className="feuilleoptions__carte-option-1" titre="Tests avec 5 utilisateurs" prix="+160 000 FCFA" note="Hors dédommagement des participants et corrections." actif={brouillon.tests} onBascule={() => bascule("tests")} />
            <CarteOption className="feuilleoptions__carte-option-2" titre="Recherche utilisateur" prix="40 000 FCFA par jour" note="Inutile si vous avez déjà vos données. Un designer confirme le nombre de jours." actif={brouillon.recherche} onBascule={() => bascule("recherche")} />
          </div>
          <div className="feuilleoptions__espace-2" aria-hidden="true" />
          <div className="feuilleoptions__espace-3" aria-hidden="true" />
          <p className="feuilleoptions__total-1">{"Total : " + total + " FCFA"}</p>
          <Bouton className="feuilleoptions__bouton-1" onClick={appliquer}>Appliquer</Bouton>
        </div>
    </div>
  )
}
