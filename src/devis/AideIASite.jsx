import { useEcoute, useAide } from './DevisContext.jsx'
import BarreHaut from './BarreHaut.jsx'
import Bouton from './Bouton.jsx'
import svg1eb767c3 from '../assets/svg/icone-1eb767c3.svg'
import svg3f14e047 from '../assets/svg/icone-3f14e047.svg'
import svg42a03945 from '../assets/svg/vague-42a03945.svg'
import './AideIASite.css'

export default function AideIASite() {
  const c = useAide('site')
  const retour = c.retourAide
  const aide = c.aide
  const { texte, setTexte, ecoute, parler } = useEcoute(c)
  const continuer = c.lancerIA
  return (
    <main className="aideiasite__racine">
      <BarreHaut className="aideiasite__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="aideiasite__progression-1">
        <img className="aideiasite__vague-1" src={svg42a03945} alt="" aria-hidden="true" />
        <p className="aideiasite__etape-1">{"Étape 2 sur 4"}</p>
      </div>
      <div className="aideiasite__contenu-1">
        <h2 className="aideiasite__decrivez-votre-projet-1">{"Décrivez votre projet."}</h2>
        <div className="aideiasite__espace-1" aria-hidden="true" />
        <p className="aideiasite__notre-ia-vous-proposera-une--1">{"Notre IA vous proposera une liste modifiable."}</p>
        <div className="aideiasite__espace-2" aria-hidden="true" />
        <div className="aideiasite__zone-de-texte-1">
          <textarea className="aideiasite__que-doivent-pouvoir-faire-vo-1" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Que doivent pouvoir faire vos clients ?" aria-label="Que doivent pouvoir faire vos clients ?" />
          <div className="aideiasite__espace-flexible-1" />
          <button className="aideiasite__ajouter-un-lien-1" type="button">
            <img className="aideiasite__icone-1" src={svg1eb767c3} alt="" aria-hidden="true" />
            <p className="aideiasite__ajouter-un-lien-2">{"Ajouter un lien"}</p>
          </button>
        </div>
        <div className="aideiasite__espace-flexible-2" />
        <button className="aideiasite__parler-1" type="button" onClick={parler} aria-pressed={ecoute}>
          <div className="aideiasite__micro-1">
            <img className="aideiasite__icone-2" src={svg3f14e047} alt="" aria-hidden="true" />
          </div>
          <p className="aideiasite__parler-2">{ecoute ? "Je vous écoute…" : "Parler"}</p>
        </button>
        <div className="aideiasite__espace-3" aria-hidden="true" />
        <Bouton className="aideiasite__bouton-1" inactif={!texte.trim()} onClick={continuer}>Continuer</Bouton>
      </div>
    </main>
  )
}
