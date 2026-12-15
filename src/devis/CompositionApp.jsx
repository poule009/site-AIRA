import { useCompo } from './DevisContext.jsx'
import BarreHaut from './BarreHaut.jsx'
import CartePage from './CartePage.jsx'
import Bouton from './Bouton.jsx'
import FeuilleAutreApp from './FeuilleAutreApp.jsx'
import svg42a03945 from '../assets/svg/vague-42a03945.svg'
import './CompositionApp.css'

export default function CompositionApp() {
  const c = useCompo('application')
  const retour = c.retour
  const aide = c.aide
  return (
    <main className="compositionapp__racine">
      <BarreHaut className="compositionapp__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="compositionapp__progression-1">
        <img className="compositionapp__vague-1" src={svg42a03945} alt="" aria-hidden="true" />
        <p className="compositionapp__etape-1">{"Étape 2 sur 4"}</p>
      </div>
      <div className="compositionapp__contenu-1">
        <h2 className="compositionapp__composez-votre-application-1">{c.etiquettes.titre}</h2>
        <div className="compositionapp__espace-1" aria-hidden="true" />
        <p className="compositionapp__touchez-les-ecrans-dont-vous-1">{c.proposition ? 'Voici notre proposition. Ajustez-la.' : c.etiquettes.sous}</p>
        <div className="compositionapp__espace-2" aria-hidden="true" />
      </div>
      <div className="compositionapp__compositeur-1">
        <div className="compositionapp__cases-1">
          <div className="compositionapp__rangee-1">
            <div className="compositionapp__ecran-connexion-1">
              <div className="compositionapp__texte-1">
                <p className="compositionapp__connexion-1">{"Connexion"}</p>
                <p className="compositionapp__25-000-fcfa-1">{"25 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-1">
                <p className="compositionapp__x-1">{"✓"}</p>
              </div>
            </div>
            <div className="compositionapp__ecran-accueil-1">
              <div className="compositionapp__texte-2">
                <p className="compositionapp__accueil-1">{"Accueil"}</p>
                <p className="compositionapp__50-000-fcfa-1">{"50 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-2">
                <p className="compositionapp__x-2">{"✓"}</p>
              </div>
            </div>
          </div>
          <div className="compositionapp__espace-3" aria-hidden="true" />
          <div className="compositionapp__rangee-2">
            <div className="compositionapp__ecran-fiche-detail-1">
              <div className="compositionapp__texte-3">
                <p className="compositionapp__fiche-detail-1">{"Fiche détail"}</p>
                <p className="compositionapp__50-000-fcfa-2">{"50 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-3">
                <p className="compositionapp__x-3">{"✓"}</p>
              </div>
            </div>
            <div className="compositionapp__ecran-reservation-1">
              <div className="compositionapp__texte-4">
                <p className="compositionapp__reservation-1">{"Réservation"}</p>
                <p className="compositionapp__90-000-fcfa-1">{"90 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-4">
                <p className="compositionapp__x-4">{"✓"}</p>
              </div>
            </div>
          </div>
          <div className="compositionapp__espace-4" aria-hidden="true" />
          <div className="compositionapp__rangee-3">
            <div className="compositionapp__ecran-paiement-1">
              <div className="compositionapp__texte-5">
                <p className="compositionapp__paiement-1">{"Paiement"}</p>
                <p className="compositionapp__90-000-fcfa-2">{"90 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-5">
                <p className="compositionapp__x-5">{"+"}</p>
              </div>
            </div>
            <div className="compositionapp__ecran-confirmation-1">
              <div className="compositionapp__texte-6">
                <p className="compositionapp__confirmation-1">{"Confirmation"}</p>
                <p className="compositionapp__25-000-fcfa-2">{"25 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-6">
                <p className="compositionapp__x-6">{"✓"}</p>
              </div>
            </div>
          </div>
          <div className="compositionapp__espace-5" aria-hidden="true" />
          <div className="compositionapp__rangee-4">
            <div className="compositionapp__ecran-messagerie-1">
              <div className="compositionapp__texte-7">
                <p className="compositionapp__messagerie-1">{"Messagerie"}</p>
                <p className="compositionapp__90-000-fcfa-3">{"90 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-7">
                <p className="compositionapp__x-7">{"+"}</p>
              </div>
            </div>
            <div className="compositionapp__ecran-profil-1">
              <div className="compositionapp__texte-8">
                <p className="compositionapp__profil-1">{"Profil"}</p>
                <p className="compositionapp__50-000-fcfa-3">{"50 000 FCFA"}</p>
              </div>
              <div className="compositionapp__marque-8">
                <p className="compositionapp__x-8">{"+"}</p>
              </div>
            </div>
          </div>
          <div className="compositionapp__espace-6" aria-hidden="true" />
          <button className="compositionapp__ajouter-un-autre-ecran-1" type="button" onClick={c.ouvrirAutre}>
            <p className="compositionapp__un-autre-ecran-1">{c.etiquettes.autre}</p>
          </button>
          <button className="compositionapp__aide-au-choix-1" type="button" onClick={c.aideChoix}>
            <p className="compositionapp__vous-ne-savez-pas-quoi-chois-1">{"Vous ne savez pas quoi choisir ?"}</p>
          </button>
        </div>
        <div className="compositionapp__espace-flexible-1" />
        <div className="compositionapp__total-en-direct-1">
          <div className="compositionapp__ligne-1">
            <p className="compositionapp__5-ecrans-1">{c.nombreLibelle}{c.delai && (<><br /><span style={{ fontSize: 12 }}>{c.delai}</span></>)}</p>
            <div className="compositionapp__montant-1">
              <p className="compositionapp__240-000-1">{c.total}</p>
              <p className="compositionapp__fcfa-1">{"FCFA"}</p>
            </div>
          </div>
          <Bouton className="compositionapp__bouton-1" inactif={c.nombre === 0} onClick={c.continuer}>Continuer</Bouton>
        </div>
      </div>
      {c.autreOuvert && <FeuilleAutreApp onFermer={c.fermerAutre} onAjouter={c.ajouterAutre} />}
    </main>
  )
}
