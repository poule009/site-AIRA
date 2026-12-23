import { useEffect, useRef, useState } from 'react'
import { useTunnel } from './TunnelContext.jsx'
import { joindre, useVocal } from './vocal.js'
import { TAILLE_MAX, TROP_LOURD, garder } from '../devis/pieces.js'
import './besoin.css'

const QUESTIONS = ['Que faites-vous ?', 'Qu’est-ce qui vous bloque ?', 'Que doit pouvoir faire votre client ?']
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`

const Icone = ({ d, taille = 22 }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const TROMBONE = 'M21 11.5l-8.6 8.6a5 5 0 0 1-7-7l9.2-9.2a3.4 3.4 0 0 1 4.8 4.8l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5'
const MICRO = 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3'
const LIEN = 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1'
const PHOTO = 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7a3.500 3.500 0 0 0 0 7z'

function Puce({ texte, onRetirer, onClick, label }) {
  return (
    <span className="besoin__puce">
      {onClick
        ? <button type="button" className="besoin__puce-texte" aria-label={label} onClick={onClick}>{texte}</button>
        : <span className="besoin__puce-texte">{texte}</span>}
      {onRetirer && <button type="button" className="besoin__puce-croix" aria-label={`Retirer ${label || texte}`} onClick={onRetirer}><Icone d="M7 7l10 10M17 7L7 17" taille={16} /></button>}
    </span>
  )
}

export function Vocaux({ retirable }) {
  const { vocaux, retirerVocal } = useTunnel()
  const [lu, setLu] = useState(null)
  const son = useRef(null)
  useEffect(() => () => son.current?.pause(), [])
  const ecouter = (v) => {
    son.current?.pause()
    if (lu === v.url) { setLu(null); return }
    son.current = new Audio(v.url)
    son.current.onended = () => setLu(null)
    son.current.play().then(() => setLu(v.url), () => setLu(null))
  }
  return vocaux.map((v) => (
    <Puce
      key={v.url}
      texte={lu === v.url ? '❚❚ Lecture…' : `▶ Vocal ${mmss(v.duree)}`}
      label={`Écouter le vocal de ${mmss(v.duree)}`}
      onClick={() => ecouter(v)}
      onRetirer={retirable ? () => { son.current?.pause(); setLu(null); retirerVocal(v.url) } : null}
    />
  ))
}

function Joindre({ onFermer }) {
  const { etat, maj } = useTunnel()
  const [saisie, setSaisie] = useState(false)
  const [lien, setLien] = useState(etat.lien)
  const fichier = useRef(null)
  const [lourd, setLourd] = useState(false)
  const site = etat.prestation !== 'creation'
  useEffect(() => {
    const touche = (e) => { if (e.key === 'Escape') onFermer() }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [onFermer])
  return (
    <div className="tn-feuille" role="dialog" aria-modal="true" aria-label="Joindre un lien, une photo ou un fichier">
      <button className="tn-voile" type="button" aria-label="Fermer" tabIndex={-1} onClick={onFermer} />
      <div className="tn-panneau">
        <button type="button" className="tn-fermer" aria-label="Fermer" onClick={onFermer}><Icone d="M6 6l12 12M18 6L6 18" taille={18} /></button>
        <h2 className="tn-feuille__titre">Joindre</h2>
        <p className="tn-feuille__sous">{site ? 'L’adresse de votre site actuel, votre logo ou une capture.' : 'Un logo, la photo d’un croquis ou un site que vous aimez.'}</p>
        {saisie ? (
          <form className="besoin__lien" onSubmit={(e) => { e.preventDefault(); maj({ lien: lien.trim() }); onFermer() }}>
            <input data-sans-elargir className="tn-champ__saisie" aria-label="Lien" inputMode="url" autoFocus value={lien} placeholder={site ? 'Adresse de votre site' : 'Lien d’un site que vous aimez'} onChange={(e) => setLien(e.target.value)} />
            <button type="submit" className="tn-bouton">Ajouter</button>
          </form>
        ) : (
          <button type="button" className="besoin__choix" onClick={() => setSaisie(true)}><Icone d={LIEN} />Un lien</button>
        )}
        <button type="button" className="besoin__choix" onClick={() => fichier.current.click()}><Icone d={PHOTO} />Une photo ou un fichier</button>
        <input ref={fichier} type="file" hidden onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; if (f.size > TAILLE_MAX) { setLourd(true); e.target.value = ''; return } garder('tunnel', f); maj({ fichier: f.name }); onFermer() }} />
        {lourd && <p className="tn-feuille__sous" role="alert">{TROP_LOURD}</p>}
      </div>
    </div>
  )
}

export default function Besoin({ prix, onContinuer }) {
  const { etat, maj, vocaux, ajouterVocal } = useTunnel()
  const [joindreOuvert, setJoindreOuvert] = useState(false)
  const zone = useRef(null)
  const ondes = useRef(null)
  const texte = useRef(etat.besoin)
  texte.current = etat.besoin
  const v = useVocal({
    ondes,
    onPhrase: (p) => { texte.current = joindre(texte.current, p); maj({ besoin: texte.current }) },
    onFin: ajouterVocal,
  })
  const affiche = v.ecoute ? joindre(etat.besoin, v.provisoire) : etat.besoin
  useEffect(() => { if (v.ecoute && zone.current) zone.current.scrollTop = zone.current.scrollHeight }, [affiche, v.ecoute])

  const aide = v.refus ? 'Micro non autorisé : écrivez votre besoin.'
    : v.ecoute ? (v.direct ? 'Nous vous écoutons…' : 'Enregistrement en cours. Le texte en direct n’est pas disponible ici.')
      : vocaux.length ? (etat.besoin.trim() ? 'Relisez et corrigez si besoin.' : 'Ajoutez quelques mots à côté de votre vocal.')
        : 'Écrivez, ou touchez le micro.'

  return (
    <>
      <p className="tnm__sous besoin__aide" aria-live="polite">{aide}</p>
      <div className="besoin__zone">
        {v.ecoute && <p className="besoin__question">{QUESTIONS[Math.floor(v.secondes / 4) % QUESTIONS.length]}</p>}
        <textarea ref={zone} data-sans-elargir className="besoin__texte" aria-label="Décrivez votre besoin" placeholder={etat.prestation === 'design-system' ? 'Par exemple : nos écrans n’ont pas tous les mêmes boutons ni les mêmes couleurs.' : etat.prestation === 'refonte' ? 'Par exemple : les clients ne trouvent pas le bouton pour commander.' : 'Que faites-vous, et qu’est-ce qui vous bloque aujourd’hui ?'} value={affiche} readOnly={v.ecoute} onChange={(e) => maj({ besoin: e.target.value })} />
        <div className="besoin__puces">
          {!v.ecoute && <Vocaux retirable />}
          {etat.lien && <Puce texte={etat.lien} onRetirer={() => maj({ lien: '' })} />}
          {etat.fichier && <Puce texte={etat.fichier} onRetirer={() => maj({ fichier: '' })} />}
        </div>
      </div>
      <div className="besoin__bas">
        {v.ecoute ? (
          <div className="besoin__barre">
            <b className="besoin__chrono">{mmss(v.secondes)}</b>
            <div className="besoin__ondes" ref={ondes} aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
            <button type="button" className="besoin__terminer" onClick={v.arreter}>Terminer</button>
          </div>
        ) : (
          <>
            {prix}
            <div className="besoin__barre">
              <button type="button" className="besoin__joindre" onClick={() => setJoindreOuvert(true)}><Icone d={TROMBONE} />Joindre</button>
              <button type="button" className="besoin__micro" aria-label="Parler" onClick={v.demarrer}><Icone d={MICRO} /></button>
              <button type="button" className="tn-bouton" onClick={onContinuer}>Continuer</button>
            </div>
          </>
        )}
      </div>
      {joindreOuvert && <Joindre onFermer={() => setJoindreOuvert(false)} />}
    </>
  )
}
