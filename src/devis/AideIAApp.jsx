import { useEcoute, useAide } from './DevisContext.jsx'
import BarreHaut from './BarreHaut.jsx'
import Bouton from './Bouton.jsx'
import svg1eb767c3 from '../assets/svg/icone-1eb767c3.svg'
import svg3f14e047 from '../assets/svg/icone-3f14e047.svg'
import svg42a03945 from '../assets/svg/vague-42a03945.svg'
import './AideIAApp.css'

export default function AideIAApp() {
  const c = useAide('application')
  const retour = c.retourAide
  const aide = c.aide
  const { texte, setTexte, ecoute, parler } = useEcoute(c)
  const continuer = c.lancerIA
  return (
    <main className="aideiaapp__racine">
      <BarreHaut className="aideiaapp__barre-du-haut-1" onRetour={retour} onAide={aide} />
      <div className="aideiaapp__progression-1">
        <img className="aideiaapp__vague-1" src={svg42a03945} alt="" aria-hidden="true" />
        <p className="aideiaapp__etape-1">{"Étape 2 sur 4"}</p>
      </div>
      <div className="aideiaapp__contenu-1">
        <h2 className="aideiaapp__decrivez-votre-projet-1">{"Décrivez votre projet."}</h2>
        <div className="aideiaapp__espace-1" aria-hidden="true" />
        <p className="aideiaapp__notre-ia-vous-proposera-une--1">{"Notre IA vous proposera une liste modifiable."}</p>
        <div className="aideiaapp__espace-2" aria-hidden="true" />
        <div className="aideiaapp__zone-de-texte-1">
          <textarea className="aideiaapp__que-doivent-pouvoir-faire-vo-1" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Que doivent pouvoir faire vos clients ?" aria-label="Que doivent pouvoir faire vos clients ?" />
          <div className="aideiaapp__espace-flexible-1" />
          <button className="aideiaapp__ajouter-un-lien-1" type="button">
            <img className="aideiaapp__icone-1" src={svg1eb767c3} alt="" aria-hidden="true" />
            <p className="aideiaapp__ajouter-un-lien-2">{"Ajouter un lien"}</p>
          </button>
        </div>
        <div className="aideiaapp__espace-flexible-2" />
        <button className="aideiaapp__parler-1" type="button" onClick={parler} aria-pressed={ecoute}>
          <div className="aideiaapp__micro-1">
            <img className="aideiaapp__icone-2" src={svg3f14e047} alt="" aria-hidden="true" />
          </div>
          <p className="aideiaapp__parler-2">{ecoute ? "Je vous écoute…" : "Parler"}</p>
        </button>
        <div className="aideiaapp__espace-3" aria-hidden="true" />
        <Bouton className="aideiaapp__bouton-1" inactif={!texte.trim()} onClick={continuer}>Continuer</Bouton>
      </div>
    </main>
  )
}
