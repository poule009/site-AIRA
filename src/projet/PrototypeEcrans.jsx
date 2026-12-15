import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import FeuilleValider from './FeuilleValider.jsx'
import ViewerPrototype from '../prototype/ViewerPrototype.jsx'
import { envoyerDemande } from '../devis/envoi.js'
import svgfdec3e70 from '../assets/svg/icone-fdec3e70.svg'
import './PrototypeEcrans.css'

export default function PrototypeEcrans() {
  const navigate = useNavigate()
  const retour = () => navigate('/mon-espace')
  const [feuille, setFeuille] = useState(null)
  return (
    <main className="prototypeecrans__racine">
      <div className="prototypeecrans__barre-du-haut-1">
        <button className="prototypeecrans__retour-1" type="button" onClick={retour}>
          <img className="prototypeecrans__icone-1" src={svgfdec3e70} alt="" aria-hidden="true" />
          <p className="prototypeecrans__retour-2">{"Mon projet"}</p>
        </button>
      </div>
      <div className="prototypeecrans__contenu-1">
        <h2 className="prototypeecrans__votre-prototype-1">{"Votre prototype."}</h2>
        <div className="prototypeecrans__espace-1" aria-hidden="true" />
        <div style={{ alignSelf: 'stretch', width: '100%', minWidth: 0, paddingBottom: 8 }}>
          <ViewerPrototype
            mode="mobile"
            onEnvoyer={(retouches) => { envoyerDemande('retouche-prototype', { retouches }); navigate('/projet/prototype/retouche-envoyee') }}
            onValider={() => setFeuille('valider')}
          />
        </div>
      </div>
      {feuille === 'valider' && <FeuilleValider onFermer={() => setFeuille(null)} />}
    </main>
  )
}
