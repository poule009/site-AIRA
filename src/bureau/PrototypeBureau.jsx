import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ecrire, lire } from '../stockage.js'
import { envoyerDemande } from '../devis/envoi.js'
import ViewerPrototype from '../prototype/ViewerPrototype.jsx'
import trace from '../assets/svg/trace-aaad481c.svg'
import './PrototypeBureau.css'

// « Votre prototype » (ordinateur) : les vrais écrans Kër, à commenter en touchant l'endroit à retoucher.
export default function PrototypeBureau() {
  const nav = useNavigate()
  const [confirmer, setConfirmer] = useState(false)
  useEffect(() => {
    if (!confirmer) return undefined
    const surEchap = (e) => e.key === 'Escape' && setConfirmer(false)
    window.addEventListener('keydown', surEchap)
    return () => window.removeEventListener('keydown', surEchap)
  }, [confirmer])
  const enAttente = (lire('proto.retouches', []) || []).length
  const valider = () => {
    envoyerDemande('maquettes-validees', {})
    ecrire('etat', 'solde')
    nav('/mon-espace/prototype/validees')
  }
  return (
    <main className="protob">
      <Link className="protob__retour" to="/mon-espace">‹ Mon projet</Link>
      <h1 className="protob__titre">Votre prototype.</h1>
      <img className="protob__trace" src={trace} alt="" aria-hidden="true" />
      <div className="protob__cadre">
        <ViewerPrototype
          mode="bureau"
          onEnvoyer={(retouches) => { envoyerDemande('retouche-prototype', { retouches }); nav('/mon-espace/prototype/retouche-envoyee') }}
          onValider={() => setConfirmer(true)}
        />
      </div>
      {confirmer && (
        <div className="protob__voile" onClick={() => setConfirmer(false)}>
          <div className="protob__dialogue" role="dialog" aria-modal="true" aria-labelledby="protob-valider" onClick={(e) => e.stopPropagation()}>
            <h2 id="protob-valider" className="protob__dialogue-titre">Valider les maquettes ?</h2>
            <p className="protob__dialogue-texte">Vous confirmez qu’elles vous conviennent. Un écran ajouté ensuite fera l’objet d’un nouveau devis.</p>
            {enAttente > 0 && <p className="protob__dialogue-alerte">{`${enAttente} retouche${enAttente > 1 ? 's' : ''} non envoyée${enAttente > 1 ? 's' : ''} ne ser${enAttente > 1 ? 'ont' : 'a'} pas prise${enAttente > 1 ? 's' : ''} en compte.`}</p>}
            <button type="button" className="protob__valider" onClick={valider} autoFocus>Valider</button>
            <button type="button" className="protob__annuler" onClick={() => setConfirmer(false)}>Annuler</button>
          </div>
        </div>
      )}
    </main>
  )
}
