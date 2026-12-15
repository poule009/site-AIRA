import { useEffect, useRef, useState } from 'react'
import { lire, ecrire } from '../stockage.js'
import { ECRANS } from './ecrans.js'
import './ViewerPrototype.css'

// Prototype à commenter : le client choisit un écran, touche l'endroit à retoucher, écrit sa remarque.
// Les remarques sont gardées par écran, avec la position de la pastille.
export default function ViewerPrototype({ mode, onEnvoyer, onValider }) {
  const [ecran, setEcran] = useState(() => Math.min(ECRANS.length - 1, Math.max(0, lire('proto.ecran', 0))))
  const [notes, setNotes] = useState(() => lire('proto.retouches', []) || [])
  const [brouillon, setBrouillon] = useState(null) // { x, y }
  const [texte, setTexte] = useState('')
  const [actif, setActif] = useState(null)
  const champ = useRef(null)
  useEffect(() => { ecrire('proto.ecran', ecran) }, [ecran])
  useEffect(() => { ecrire('proto.retouches', notes) }, [notes])
  useEffect(() => { if (brouillon && champ.current) { champ.current.focus(); champ.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) } }, [brouillon])

  const courant = ECRANS[ecran]
  const deCetEcran = notes.map((n, i) => ({ ...n, num: i + 1 })).filter((n) => n.ecran === ecran)
  const changer = (i) => { setEcran(i); setBrouillon(null); setTexte(''); setActif(null) }
  const poser = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setActif(null)
    setBrouillon({ x: Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, y: Math.round(((e.clientY - r.top) / r.height) * 1000) / 10 })
    setTexte('')
  }
  const ajouter = () => {
    if (!texte.trim() || !brouillon) return
    setNotes([...notes, { ecran, x: brouillon.x, y: brouillon.y, texte: texte.trim() }])
    setBrouillon(null); setTexte('')
  }
  const retirer = (num) => { setNotes(notes.filter((_, i) => i + 1 !== num)); setActif(null) }
  const envoyer = () => {
    if (!notes.length) return
    onEnvoyer(notes.map((n) => ({ ecran: ECRANS[n.ecran].nom, x: n.x, y: n.y, texte: n.texte })))
    setNotes([]); ecrire('proto.retouches', [])
  }

  return (
    <div className={`vp vp--${mode}`}>
      <div className="vp__carte vp__carte--ecran">
        <div className="vp__onglets" role="tablist" aria-label="Écrans du prototype">
          {ECRANS.map((e, i) => {
            const n = notes.filter((x) => x.ecran === i).length
            return (
              <button key={e.nom} type="button" role="tab" aria-selected={i === ecran} className={'vp__onglet' + (i === ecran ? ' vp__onglet--actif' : '')} onClick={() => changer(i)}>
                {e.nom}{n > 0 && <span className="vp__compte">{n}</span>}
              </button>
            )
          })}
        </div>
        <div className="vp__scene">
          <div className="vp__telephone" onClick={poser} role="img" aria-label={`Écran ${courant.nom}. Touchez pour ajouter une retouche.`}>
            <img className="vp__image" src={courant.image} alt="" draggable="false" />
            {deCetEcran.map((n) => (
              <button key={n.num} type="button" className={'vp__pastille' + (actif === n.num ? ' vp__pastille--active' : '')} style={{ left: n.x + '%', top: n.y + '%' }} onClick={(e) => { e.stopPropagation(); setBrouillon(null); setActif(n.num) }} aria-label={`Retouche ${n.num}`}>{n.num}</button>
            ))}
            {brouillon && <span className="vp__pastille vp__pastille--brouillon" style={{ left: brouillon.x + '%', top: brouillon.y + '%' }}>{notes.length + 1}</span>}
          </div>
        </div>
      </div>

      <div className="vp__carte vp__carte--panneau">
        <p className="vp__etape">{`Écran ${ecran + 1} sur ${ECRANS.length} · ${courant.nom}`}</p>
        {brouillon ? (
          <div className="vp__saisie">
            <label className="vp__titre-saisie" htmlFor="vp-retouche">{`Retouche ${notes.length + 1}`}</label>
            <textarea id="vp-retouche" ref={champ} rows={3} value={texte} placeholder="Que faut-il changer à cet endroit ?" onChange={(e) => setTexte(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) ajouter() }} />
            <div className="vp__actions-saisie">
              <button type="button" className="vp__bouton vp__bouton--rose vp__bouton--petit" onClick={ajouter} disabled={!texte.trim()}>Ajouter la retouche</button>
              <button type="button" className="vp__lien" onClick={() => { setBrouillon(null); setTexte('') }}>Annuler</button>
            </div>
          </div>
        ) : (
          <p className="vp__aide">{deCetEcran.length ? 'Touchez ailleurs sur l’écran pour ajouter une autre retouche.' : 'Touchez l’écran à l’endroit exact que vous voulez retoucher.'}</p>
        )}
        {notes.length > 0 && (
          <ol className="vp__liste">
            {notes.map((n, i) => (
              <li key={i} className={'vp__note' + (actif === i + 1 ? ' vp__note--active' : '')}>
                <button type="button" className="vp__note-corps" onClick={() => { changer(n.ecran); setActif(i + 1) }}>
                  <span className="vp__num">{i + 1}</span>
                  <span className="vp__note-texte"><small>{ECRANS[n.ecran].nom}</small>{n.texte}</span>
                </button>
                <button type="button" className="vp__retirer" onClick={() => retirer(i + 1)} aria-label={`Retirer la retouche ${i + 1}`}>×</button>
              </li>
            ))}
          </ol>
        )}
        <div className="vp__boutons">
          <button type="button" className="vp__bouton vp__bouton--rose" onClick={envoyer} disabled={!notes.length}>
            {notes.length > 1 ? `Envoyer mes ${notes.length} retouches` : notes.length === 1 ? 'Envoyer ma retouche' : 'Envoyer mes retouches'}
          </button>
          <button type="button" className="vp__bouton vp__bouton--contour" onClick={onValider}>Valider les maquettes</button>
        </div>
      </div>
    </div>
  )
}
