import { useEffect, useState } from 'react'
import * as R from '../admin/regles.js'
import * as V from '../admin/vue.js'
import Aira from './Aira.jsx'
import * as C from './cerveau.js'

const large = () => window.matchMedia('(min-width: 1100px)').matches

function Relances({ ids, dossiers, modifier }) {
  const [choisi, setChoisi] = useState(ids[0])
  // un dossier payé entre-temps disparaît de la liste
  const restants = C.impayes(dossiers).map((x) => x.d).filter((d) => ids.includes(d.id))
  const d = restants.find((x) => x.id === choisi) || restants[0]
  if (!d) return null
  const texte = R.relanceDe(d), lien = V.lienMessage(d, texte), pr = R.prenomDe(d) || 'ce client'
  return (
    <>
      <div className="aa-brouillon">
        <small>Brouillon pour {pr}, pas encore envoyé</small>
        <p>{texte}</p>
        <div className="aa-rangee">
          <a className="aa-action aa-forte" href={lien.href} target="_blank" rel="noreferrer">{lien.par === 'WhatsApp' ? 'Ouvrir dans WhatsApp' : 'Ouvrir l’e-mail'}</a>
          <button type="button" className="aa-action" onClick={() => modifier(d, texte)}>Modifier</button>
        </div>
      </div>
      {restants.length > 1 && (
        <div className="aa-rangee">
          {restants.filter((x) => x.id !== d.id).map((x) => <button type="button" className="aa-action" key={x.id} onClick={() => setChoisi(x.id)}>Brouillon pour {R.prenomDe(x) || 'ce client'}</button>)}
        </div>
      )}
    </>
  )
}

export default function AiraAdmin({ dossiers, aller, modifier, ouvert, setOuvert }) {
  const [place, setPlace] = useState(() => (large() ? 'colonne' : 'plein'))
  useEffect(() => {
    const m = () => setPlace(large() ? 'colonne' : 'plein')
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  const ouvrir = (chemin) => { if (place === 'plein') setOuvert(false); aller(chemin) }
  return (
    <Aira genre="admin" place={place} sous="Elle prépare, vous validez" ouvert={ouvert} setOuvert={setOuvert}
      accueil={{ t: 'Bonjour. Que voulez-vous savoir ?' }}
      puces={C.PUCES_ADMIN.map((p) => ({ q: p.q, r: () => p.r(dossiers) }))}
      repondre={(q, fil) => C.repondreAdmin(q, fil, dossiers)}
      suite={(m) => (
        <>
          {m.relances && <Relances ids={m.relances} dossiers={dossiers} modifier={modifier} />}
          {m.ouvrir && <div className="aa-rangee">{m.ouvrir.map((o) => <button type="button" className="aa-action" key={o.chemin} onClick={() => ouvrir(o.chemin)}>{o.label}</button>)}</div>}
        </>
      )} />
  )
}
