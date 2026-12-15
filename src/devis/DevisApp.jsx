import { useDevis } from './DevisContext.jsx'
import BarreHaut from './BarreHaut.jsx'
import Bouton from './Bouton.jsx'
import Segments from './Segments.jsx'
import FeuilleOptions from './FeuilleOptions.jsx'
import FeuillePrix from './FeuillePrix.jsx'
import FeuilleCoordonnees from './FeuilleCoordonnees.jsx'
import FeuilleConfirmation from './FeuilleConfirmation.jsx'
import svg049be2f9 from '../assets/svg/vague-049be2f9.svg'
import svg64592f20 from '../assets/svg/icone-64592f20.svg'
import './DevisApp.css'

export default function DevisApp() {
  const d = useDevis('application')
  const retour = d.retour
  const aide = d.aide
  const VERSIONS = [{ valeur: 'mobile', libelle: 'Mobile' }, { valeur: 'ordinateur', libelle: 'Ordinateur' }, { valeur: 'deux', libelle: 'Les deux' }]
  return (
    <main className="devisapp__racine">
      <BarreHaut className="devisapp__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="devisapp__progression-1">
        <img className="devisapp__vague-1" src={svg049be2f9} alt="" aria-hidden="true" />
        <p className="devisapp__etape-1">{"Étape 3 sur 4"}</p>
      </div>
      <div className="devisapp__contenu-1">
        <h2 className="devisapp__votre-devis-1">{"Votre devis"}</h2>
        <div className="devisapp__espace-1" aria-hidden="true" />
        <div className="devisapp__total-1">
          <div className="devisapp__montant-1">
            <p className="devisapp__240-000-1">{d.total}</p>
            <p className="devisapp__fcfa-1">{"FCFA"}</p>
          </div>
          <p className="devisapp__5-ecrans-version-mobile-2-si-1">{d.resume[0]}<br />{d.resume[1]}</p>
        </div>
        <div className="devisapp__espace-2" aria-hidden="true" />
        <button className="devisapp__ligne-detail-1" type="button" onClick={d.modifier}>
          <p className="devisapp__modifier-mes-ecrans-1">{d.libelleModifier}</p>
          <img className="devisapp__icone-1" src={svg64592f20} alt="" aria-hidden="true" />
        </button>
        <button className="devisapp__ligne-options-1" type="button" onClick={d.ouvrirOptions}>
          <p className="devisapp__options-1">{"Options"}</p>
          <img className="devisapp__icone-2" src={svg64592f20} alt="" aria-hidden="true" />
        </button>
        <button className="devisapp__ligne-prix-1" type="button" onClick={d.ouvrirPrix}>
          <p className="devisapp__comment-le-prix-est-calcule-1">{"Comment le prix est calculé"}</p>
          <img className="devisapp__icone-3" src={svg64592f20} alt="" aria-hidden="true" />
        </button>
        <div className="devisapp__espace-flexible-1" />
        <Bouton className="devisapp__bouton-1" onClick={d.continuer}>Continuer avec ce devis</Bouton>
        <div className="devisapp__espace-3" aria-hidden="true" />
        <button className="devisapp__faire-verifier-par-un-design-1" type="button" onClick={d.verifier}>
          <p className="devisapp__faire-verifier-par-un-design-2">{"Faire vérifier par un designer"}</p>
        </button>
        <div className="devisapp__espace-4" aria-hidden="true" />
        <p className="devisapp__le-prix-devient-ferme-quand--1">{"Le prix devient ferme quand vous validez."}<br />{d.noteFinale}</p>
      </div>
      {d.feuille === 'options' && <FeuilleOptions onFermer={d.fermer} onAppliquer={d.appliquerOptions} optionsInitiales={d.options} base={d.base} />}
      {d.feuille === 'prix' && <FeuillePrix onFermer={d.fermer} />}
      {d.feuille === 'coordonnees' && <FeuilleCoordonnees onFermer={d.fermer} contact={d.contact} maj={d.majContact} onValider={d.valider} />}
      {d.feuille === 'confirmation' && <FeuilleConfirmation contact={d.contact} onModifier={d.modifierContact} onSuivre={d.suivre} onAide={d.aide} />}
    </main>
  )
}
