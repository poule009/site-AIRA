// La fenêtre d'Aira : fermée au départ, un bouton l'ouvre, la croix la ferme. La discussion reste tant qu'on est sur l'espace.
import { useEffect, useRef, useState } from 'react'
import './aira.css'

const Logo = () => <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />

export default function Aira({ genre, sous, accueil, puces, repondre, suite, place, ouvert, setOuvert, classe = '' }) {
  const [fil, setFil] = useState([])
  const [saisie, setSaisie] = useState('')
  const [attente, setAttente] = useState(false)
  const filRef = useRef(null)
  const champRef = useRef(null)
  const boutonRef = useRef(null)
  const dejaOuvert = useRef(false)

  useEffect(() => { const f = filRef.current; if (f) f.scrollTop = f.scrollHeight }, [fil, attente, ouvert])
  useEffect(() => {
    if (!ouvert) {
      if (dejaOuvert.current) boutonRef.current?.focus()
      return undefined
    }
    dejaOuvert.current = true
    // sur téléphone, le clavier ne s'ouvre pas tout seul
    if (window.matchMedia('(min-width: 700px)').matches) champRef.current?.focus()
    const touche = (e) => e.key === 'Escape' && !document.querySelector('.ad-voile') && setOuvert(false)
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [ouvert, setOuvert])

  const demander = async (question, direct) => {
    const avant = fil
    setFil((f) => [...f, { de: 'moi', t: question }])
    setAttente(true)
    const r = direct ? direct() : await repondre(question, avant)
    setFil((f) => [...f, { de: 'aira', ...r }])
    setAttente(false)
  }
  const envoyer = (e) => {
    e.preventDefault()
    const q = saisie.trim()
    if (!q || attente) return
    setSaisie('')
    demander(q)
  }

  if (!ouvert) {
    return (
      <button type="button" ref={boutonRef} className={`aa-bouton aa-${genre} ${classe}`} onClick={() => setOuvert(true)} aria-label="Parler à Aira">
        <Logo /><span>Aira</span>
      </button>
    )
  }
  // un même bouton n'est montré qu'une fois, sous le message le plus récent
  const messages = [{ de: 'aira', ...accueil }, ...fil].map((m, i, L) => ({
    ...m,
    page: L.slice(i + 1).some((x) => x.page === m.page) ? undefined : m.page,
    humain: m.humain && !L.slice(i + 1).some((x) => x.humain),
    devis: m.devis && !L.slice(i + 1).some((x) => x.devis),
  }))
  return (
    <section className={`aa aa-${genre} aa-${place}`} aria-label="Assistante Aira" data-lenis-prevent>
      <header className="aa-tete">
        <Logo />
        <div><strong>Aira</strong><span>{sous}</span></div>
        <button type="button" className="aa-fermer" onClick={() => setOuvert(false)} aria-label="Fermer Aira">×</button>
      </header>
      <div className="aa-fil" ref={filRef} aria-live="polite" data-lenis-prevent>
        <div className="aa-bas">
          {messages.map((m, i) => (
            <div key={i} className={`aa-tour aa-de-${m.de}`}>
              <p className="aa-msg">{m.t}</p>
              {m.de === 'aira' && suite(m)}
            </div>
          ))}
          {attente && <div className="aa-tour aa-de-aira"><p className="aa-msg">Aira écrit…</p></div>}
        </div>
      </div>
      <div className="aa-pied">
        <div className="aa-puces">
          {puces.filter((p) => !fil.some((m) => m.t === p.q)).map((p) => (
            <button type="button" key={p.q} disabled={attente} onClick={() => demander(p.q, p.r)}>{p.q}</button>
          ))}
        </div>
        <form className="aa-saisie" onSubmit={envoyer}>
          <input ref={champRef} value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder={genre === 'admin' ? 'Demander à Aira' : 'Écrivez votre question'} aria-label="Votre question" maxLength={500} />
          <button type="submit" disabled={!saisie.trim() || attente} aria-label="Envoyer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </button>
        </form>
        <p className="aa-note">Réponses par IA, à vérifier. N’écrivez rien de privé.</p>
      </div>
    </section>
  )
}
