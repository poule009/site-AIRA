import { useState } from 'react'
import { envoyerDemande } from '../../devis/envoi.js'
import { ecrire } from '../../stockage.js'
import { chronologie, coordonnees, documents, LIBELLES_ETAPES, messagesClient, paiements, PDF } from './donnees.js'
import './accueil.css'

export function telecharger(url) {
  const a = document.createElement('a')
  a.href = url
  a.download = url.split('/').pop()
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function Stepper({ etape, libelles = false, onClick }) {
  if (!etape) return null
  const pts = [1, 2, 3, 4, 5].map((n) => (etape === 5 ? 'fait' : n < etape ? 'fait' : n === etape ? 'cours' : 'avenir'))
  const contenu = pts.map((p, i) => (
    <span key={i} className="acc-step__col">
      <i className={`acc-step__pt acc-step__pt--${p}`} />
      {i < 4 && <i className={`acc-step__trait${pts[i + 1] !== 'avenir' && p === 'fait' ? ' acc-step__trait--fait' : ''}`} />}
      {libelles && <span className={`acc-step__lib${p === 'cours' ? ' acc-step__lib--cours' : ''}`}>{LIBELLES_ETAPES[i].toUpperCase()}</span>}
    </span>
  ))
  return (
    <button type="button" className={`acc-step${libelles ? ' acc-step--lib' : ''}`} aria-label="Voir la chronologie du projet" onClick={onClick}>{contenu}</button>
  )
}

export function ListeChrono({ etat, agir }) {
  const items = chronologie(etat)
  if (!items.length) return <p className="acc-vide">Chaque étape de votre projet s’écrira ici, dès votre première demande.</p>
  return (
    <ol className="acc-chrono">
      {items.map((it, i) => {
        const contenu = (
          <>
            <i className={`acc-chrono__pt acc-chrono__pt--${it.etat}`} />
            <span className="acc-chrono__txt">
              <span className={`acc-chrono__titre${it.etat === 'avenir' ? ' acc-chrono__titre--gris' : ''}`}>{it.titre}</span>
              <span className="acc-chrono__sous">{it.sous}</span>
            </span>
            {it.lien && <span className="acc-chrono__fleche" aria-hidden="true">›</span>}
          </>
        )
        return (
          <li key={i}>
            {it.lien ? <button type="button" className="acc-chrono__ligne acc-chrono__ligne--lien" onClick={() => agir(it.lien)}>{contenu}</button> : <div className="acc-chrono__ligne">{contenu}</div>}
          </li>
        )
      })}
    </ol>
  )
}

export function ListePaiements({ etat, agir }) {
  const lignes = paiements(etat)
  if (!lignes.length) return <p className="acc-vide">Pas encore de devis. Calculez votre prix en 2 minutes.</p>
  return (
    <div className="acc-pay">
      {lignes.map((l) => (
        <button key={l.l} type="button" className="acc-pay__ligne" onClick={() => agir(l.l === 'Acompte' && l.ton === 'rose' ? 'acompte' : l.l === 'Solde' && l.ton === 'rose' ? 'solde' : 'devis')}>
          <span>{l.l}</span>
          <span className={`acc-pastille acc-pastille--${l.ton}`}>{l.t}</span>
        </button>
      ))}
    </div>
  )
}

export function ListeDocuments({ etat, agir }) {
  const docs = documents(etat)
  if (!docs.length) return <p className="acc-vide">Rien à lire pour le moment. Vos fichiers arriveront ici dès la première maquette.</p>
  return (
    <div className="acc-docs">
      {docs.map((d) => (
        <button key={d.cle} type="button" className="acc-docs__ligne" onClick={() => agir(d.cle)}>
          <i className="acc-docs__icone" />
          <span className="acc-docs__titre">{d.titre}</span>
          <span className="acc-docs__type">{d.type}</span>
        </button>
      ))}
    </div>
  )
}

export function NouvelleDemande({ agir, sombre = true, sansModifier = false }) {
  const A = [['audit', 'Demander un audit', 'Faire examiner l’existant'], ['devis', 'Demander un devis', 'Un site ou une application'], ['modifier', 'Modifier mon devis', 'Ajouter ou retirer un écran']].filter(([k]) => !(sansModifier && k === 'modifier'))
  return (
    <div className={`acc-demandes${sombre ? '' : ' acc-demandes--clair'}`}>
      {A.map(([k, t, s]) => (
        <button key={k} type="button" className="acc-demandes__btn" onClick={() => agir(k)}>
          <span className="acc-demandes__t">{t}</span>
          <span className="acc-demandes__s">{s}</span>
        </button>
      ))}
    </div>
  )
}

export function Echanges({ message, tout = false, onTout }) {
  const [version, setVersion] = useState(0)
  const [texte, setTexte] = useState('')
  const [erreur, setErreur] = useState('')
  const client = messagesClient()
  const fil = [...client.slice(0, tout ? 50 : 2), { de: 'Équipe AIRA', titre: '', texte: message, quand: '' }]
  const envoyer = () => {
    if (!texte.trim()) { setErreur('Écrivez votre message avant d’envoyer.'); return }
    envoyerDemande('message-equipe', { texte: texte.trim() })
    setTexte(''); setErreur(''); setVersion(version + 1)
  }
  return (
    <div className="acc-ech" data-v={version}>
      <ul className="acc-ech__fil">
        {fil.map((m, i) => (
          <li key={i} className={`acc-ech__msg${m.de === 'Vous' ? ' acc-ech__msg--moi' : ''}`}>
            <span className="acc-ech__tete"><b>{m.de === 'Vous' ? (m.titre || 'Vous') : m.de}</b><span>{m.quand}</span></span>
            {m.texte && <span className="acc-ech__texte">{m.texte}</span>}
          </li>
        ))}
      </ul>
      {onTout && client.length > 2 && !tout && <button type="button" className="acc-lien" onClick={onTout}>Voir tous mes envois ({client.length})</button>}
      <div className="acc-ech__saisie">
        <label className="acc-champ">
          <span className="acc-sr">Écrire à l’équipe</span>
          <input type="text" value={texte} placeholder="Écrire à l’équipe" onChange={(e) => { setTexte(e.target.value); setErreur('') }} onKeyDown={(e) => { if (e.key === 'Enter') envoyer() }} />
        </label>
        <button type="button" className="acc-bouton acc-bouton--rose acc-ech__envoyer" onClick={envoyer}>Envoyer</button>
      </div>
      {erreur && <p className="acc-erreur" role="alert">{erreur}</p>}
    </div>
  )
}

export function Coordonnees() {
  const [edition, setEdition] = useState(false)
  const [version, setVersion] = useState(0)
  const [val, setVal] = useState('')
  const [erreur, setErreur] = useState('')
  const c = coordonnees()
  const commencer = () => { setVal(c.valeur); setErreur(''); setEdition(true) }
  const valider = () => {
    const v = val.trim()
    const mail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
    const tel = v.replace(/\D/g, '').length >= 9 && !v.includes('@')
    if (!mail && !tel) { setErreur('Entrez un numéro à 9 chiffres (77 000 00 00) ou une adresse e-mail.'); return }
    ecrire(mail ? 'champ.devis.email' : 'champ.devis.tel', v)
    envoyerDemande('numero-maj', { texte: v })
    setEdition(false); setVersion(version + 1)
  }
  if (edition) {
    return (
      <div className="acc-coord acc-coord--edit" data-v={version}>
        <label className="acc-champ">
          <span className="acc-sr">Numéro WhatsApp ou e-mail</span>
          <input type="text" autoFocus value={val} placeholder="77 000 00 00" onChange={(e) => { setVal(e.target.value); setErreur('') }} onKeyDown={(e) => { if (e.key === 'Enter') valider() }} />
        </label>
        {erreur && <p className="acc-erreur" role="alert">{erreur}</p>}
        <div className="acc-coord__actions">
          <button type="button" className="acc-bouton acc-bouton--rose" onClick={valider}>Mettre à jour</button>
          <button type="button" className="acc-bouton acc-bouton--contour" onClick={() => setEdition(false)}>Annuler</button>
        </div>
      </div>
    )
  }
  return (
    <div className="acc-coord" data-v={version}>
      <div>
        <span className="acc-coord__canal">{c.canal}</span>
        <span className="acc-coord__val">{c.valeur || 'Pas encore renseigné'}</span>
      </div>
      <button type="button" className="acc-lien acc-lien--souligne" onClick={commencer}>{c.valeur ? (c.canal === 'WhatsApp' ? 'Modifier le numéro' : 'Modifier l’adresse') : 'Ajouter mon numéro'}</button>
    </div>
  )
}
export { PDF }
