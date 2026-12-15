import { useCompo } from './DevisContext.jsx'
import BarreHaut from './BarreHaut.jsx'
import CartePage from './CartePage.jsx'
import Bouton from './Bouton.jsx'
import FeuilleAutreSite from './FeuilleAutreSite.jsx'
import svg42a03945 from '../assets/svg/vague-42a03945.svg'
import './CompositionSite.css'

export default function CompositionSite() {
  const c = useCompo('site')
  const retour = c.retour
  const aide = c.aide
  return (
    <main className="compositionsite__racine">
      <BarreHaut className="compositionsite__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="compositionsite__progression-1">
        <img className="compositionsite__vague-1" src={svg42a03945} alt="" aria-hidden="true" />
        <p className="compositionsite__etape-1">{"Étape 2 sur 4"}</p>
      </div>
      <div className="compositionsite__contenu-1">
        <h2 className="compositionsite__composez-votre-site-1">{c.etiquettes.titre}</h2>
        <div className="compositionsite__espace-1" aria-hidden="true" />
        <p className="compositionsite__touchez-les-pages-dont-vous--1">{c.proposition ? 'Voici notre proposition. Ajustez-la.' : c.etiquettes.sous}</p>
        <div className="compositionsite__espace-2" aria-hidden="true" />
      </div>
      <div className="compositionsite__compositeur-1">
        <div className="compositionsite__cases-1">
          <div className="compositionsite__rangee-1">
            <CartePage className="compositionsite__page-accueil-1" nom="Accueil" prix="50 000 FCFA" actif={c.est("accueil")} onClick={() => c.basculer("accueil")} />
            <CartePage className="compositionsite__page-services-1" nom="Services" prix="50 000 FCFA" actif={c.est("services")} onClick={() => c.basculer("services")} />
          </div>
          <div className="compositionsite__espace-3" aria-hidden="true" />
          <div className="compositionsite__rangee-2">
            <CartePage className="compositionsite__page-reservation-1" nom="Réservation" prix="90 000 FCFA" actif={c.est("reservation")} onClick={() => c.basculer("reservation")} />
            <CartePage className="compositionsite__page-confirmation-1" nom="Confirmation" prix="25 000 FCFA" actif={c.est("confirmation")} onClick={() => c.basculer("confirmation")} />
          </div>
          <div className="compositionsite__espace-4" aria-hidden="true" />
          <div className="compositionsite__rangee-3">
            <CartePage className="compositionsite__page-contact-1" nom="Contact" prix="25 000 FCFA" actif={c.est("contact")} onClick={() => c.basculer("contact")} />
            <CartePage className="compositionsite__page-a-propos-1" nom="À propos" prix="25 000 FCFA" actif={c.est("a-propos")} onClick={() => c.basculer("a-propos")} />
          </div>
          <div className="compositionsite__espace-5" aria-hidden="true" />
          {c.extrasRangees.map((rangee, i) => (
          <div className="compositionsite__rangee-1" key={i} style={{ marginTop: 12 }}>
            {rangee.map((x) => (
              <CartePage className="compositionsite__page-accueil-1" key={x.id} nom={x.nom} prix="À chiffrer" actif onClick={() => c.retirerAutre(x.id)} />
            ))}
            {rangee.length < 2 && <div className="compositionsite__page-accueil-1" aria-hidden="true" />}
          </div>
        ))}
        <button className="compositionsite__ajouter-une-autre-page-1" type="button" onClick={c.ouvrirAutre}>
            <p className="compositionsite__une-autre-page-1">{c.etiquettes.autre}</p>
          </button>
          <button className="compositionsite__aide-au-choix-1" type="button" onClick={c.aideChoix}>
            <p className="compositionsite__vous-ne-savez-pas-quoi-chois-1">{"Vous ne savez pas quoi choisir ?"}</p>
          </button>
        </div>
        <div className="compositionsite__espace-flexible-1" />
        <div className="compositionsite__total-en-direct-1">
          <div className="compositionsite__ligne-1">
            <p className="compositionsite__4-pages-1">{c.nombreLibelle}{c.delai && (<><br /><span style={{ fontSize: 12 }}>{c.delai}</span></>)}</p>
            <div className="compositionsite__montant-1">
              <p className="compositionsite__215-000-1">{c.total}</p>
              <p className="compositionsite__fcfa-1">{"FCFA"}</p>
            </div>
          </div>
          <Bouton className="compositionsite__bouton-1" inactif={c.nombre === 0} onClick={c.continuer}>Continuer</Bouton>
        </div>
      </div>
      {c.autreOuvert && <FeuilleAutreSite onFermer={c.fermerAutre} onAjouter={c.ajouterAutre} />}
    </main>
  )
}
