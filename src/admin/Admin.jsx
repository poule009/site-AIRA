// Espace administration d'AIRA.
// Adresses : /admin, /admin/statistiques, /admin/dossiers, /admin/dossier/:id, /admin/dossier/:id/devis,
// /admin/clients, /admin/client/:email, /admin/paiements, /admin/etudes, /admin/reglages.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { lire } from '../stockage.js'
import { deconnecter, demanderCode, verifierCode } from '../devis/compte.js'
import FiltreLiquide from '../travaux/FiltreLiquide.jsx'
import NavLiquide from './NavLiquide.jsx'
import * as api from './api.js'
import * as R from './regles.js'
import * as V from './vue.js'
import './admin.css'

/* ---------- petites pièces ---------- */
const P = {
  jour: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  stats: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  dossiers: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  clients: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.9.7 3.1 2.4 3.5 5.2',
  paiements: 'M2.5 5h19v14h-19zM2.5 10h19M6 15h4',
  etudes: 'M3 4h18v16H3zM9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 16l-5-5-9 9',
  reglages: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  site: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  sortir: 'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10',
  cherche: 'M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM20 20l-4.5-4.5',
  msg: 'M4 5h16v11H9l-5 4z',
  alerte: 'M12 4l9 16H3zM12 10v4M12 17v.5',
}
const Ic = ({ n }) => <svg className="ad-ic" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>
const Puce = ({ d }) => { const [c, t] = V.puce(d); return <span className={`ad-puce ad-p-${c}`}>{t}</span> }
const F = (n) => `${R.fmt(n)}\u00A0FCFA`
const jourCourt = (d) => (d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '')
const de = (n) => (/^[aeiouyéèh]/i.test(n || '') ? `d’${n}` : `de ${n}`)
const sansAccents = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const contient = (q, ...champs) => !q.trim() || champs.some((c) => sansAccents(c).includes(sansAccents(q.trim())))

function Entree({ surEntree }) {
  const [mail, setMail] = useState('')
  const [code, setCode] = useState('')
  const [parti, setParti] = useState(false)
  const [erreur, setErreur] = useState('')
  const [attente, setAttente] = useState(false)
  const envoyer = async (e) => {
    e.preventDefault()
    setAttente(true); setErreur('')
    if (!parti) {
      const probleme = /^\S+@\S+\.\S+$/.test(mail.trim()) ? await demanderCode(mail) : 'Écrivez une adresse e-mail complète.'
      if (probleme) setErreur(probleme)
      else setParti(true)
    } else if (await verifierCode(mail, code.trim())) surEntree()
    else setErreur('Ce code n’est pas reconnu.')
    setAttente(false)
  }
  return (
    <div className="ad ad-entree">
      <form className="ad-tuile" onSubmit={envoyer}>
        <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="36" height="36" />
        <h1>Administration AIRA</h1>
        <p className="ad-gris">{parti ? `Un code vient de partir à ${mail}.` : 'Connectez-vous avec l’adresse de l’agence.'}</p>
        {parti
          ? <label>Code reçu par e-mail<input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} autoFocus /></label>
          : <label>Adresse e-mail<input type="email" autoComplete="email" value={mail} onChange={(e) => setMail(e.target.value)} /></label>}
        {erreur && <p role="alert" className="ad-erreur">{erreur}</p>}
        <button className="ad-b ad-plein" disabled={attente}>{parti ? 'Entrer' : 'Recevoir un code'}</button>
      </form>
    </div>
  )
}

function Voile({ titre, fermer, children, large }) {
  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [fermer])
  return (
    <div className="ad-voile" onMouseDown={(e) => e.target === e.currentTarget && fermer()}>
      <section role="dialog" aria-modal="true" aria-label={titre} className={`ad-fenetre ${large ? 'large' : ''}`}>{children}</section>
    </div>
  )
}

function Fenetre({ cfg, fermer }) {
  const [valeurs, setValeurs] = useState(() => cfg.champs.map((c) => String(c[1])))
  const [erreur, setErreur] = useState('')
  const [attente, setAttente] = useState(false)
  const confirmer = async () => {
    if (valeurs.some((v) => !v.trim())) return setErreur('Remplissez tous les champs avant de continuer.')
    setAttente(true)
    await cfg.fait(valeurs.map((v) => v.trim()))
  }
  return (
    <Voile titre={cfg.titre} fermer={fermer}>
      <p className="ad-surtitre">{cfg.kicker}</p>
      <h2>{cfg.titre}</h2>
      {cfg.texte && <p className="ad-gris">{cfg.texte}</p>}
      {cfg.champs.map(([label, , lignes], k) => (
        <label key={label}>{label}
          {lignes > 1
            ? <textarea rows={lignes} value={valeurs[k]} autoFocus={k === 0} onChange={(e) => { const v = [...valeurs]; v[k] = e.target.value; setValeurs(v); setErreur('') }} />
            : <input value={valeurs[k]} autoFocus={k === 0} onChange={(e) => { const v = [...valeurs]; v[k] = e.target.value; setValeurs(v); setErreur('') }} />}
        </label>
      ))}
      {erreur && <p role="alert" className="ad-erreur">{erreur}</p>}
      <div className="ad-rang">
        <button type="button" className="ad-b ad-plein" disabled={attente} onClick={confirmer}>{cfg.ok}</button>
        <button type="button" className="ad-b" onClick={fermer}>Annuler</button>
      </div>
    </Voile>
  )
}

// Après une action, on prévient le client là où il a dit vouloir être joint : WhatsApp, sinon e-mail.
function Prevenir({ cfg, fermer }) {
  const { d, texte, fait } = cfg
  const [mot, setMot] = useState(texte)
  const l = V.lienMessage(d, mot)
  return (
    <Voile titre={`Prévenir ${R.nomDe(d)}`} fermer={fermer}>
      {fait && <span className="ad-ok">✓ {fait}</span>}
      <h2>Prévenez {R.nomDe(d)}.</h2>
      <p className="ad-gris">{l.par === 'WhatsApp' ? `Par WhatsApp, au ${d.telephone}.` : `Pas de numéro WhatsApp : par e-mail, à ${d.email}.`} Le lien de son espace est ajouté au message.</p>
      <label>Votre message, modifiable<textarea rows="4" value={mot} onChange={(e) => setMot(e.target.value)} /></label>
      <div className="ad-rang">
        <a className="ad-b ad-plein" href={l.href} target="_blank" rel="noreferrer" onClick={() => setTimeout(fermer, 300)}><Ic n="msg" />{l.par === 'WhatsApp' ? 'Ouvrir WhatsApp' : 'Ouvrir l’e-mail'}</a>
        <button type="button" className="ad-b" onClick={fermer}>Plus tard</button>
      </div>
    </Voile>
  )
}

function Pieces({ pieces, prevenir }) {
  const [ouvertes, setOuvertes] = useState({})
  const ouvrir = async (p) => {
    try {
      const url = await api.ouvrirPiece(p.chemin)
      setOuvertes((o) => ({ ...o, [p.chemin]: url }))
    } catch (e) {
      prevenir('Ce fichier n’a pas pu être récupéré.', true)
    }
  }
  return pieces.map((p) => {
    const url = ouvertes[p.chemin]
    return (
      <div className="ad-paire" key={p.chemin}>
        <span className="ad-gris">{p.genre === 'vocal' ? 'Message vocal' : p.nom}</span>
        {!url ? <button type="button" className="ad-b ad-petitb" onClick={() => ouvrir(p)}>{p.genre === 'vocal' ? 'Écouter' : 'Ouvrir'}</button>
          : p.genre === 'vocal' ? <audio controls autoPlay src={url} />
            : <a href={url} download={p.nom}>Télécharger</a>}
      </div>
    )
  })
}

const TACHES = { inscrire: 'S’inscrire', payer: 'Payer', commander: 'Commander' }
const APPAREILS = { telephone: 'Téléphone', ordinateur: 'Ordinateur', deux: 'Les deux (2 audits)' }
function demandeEnClair(d, j) {
  const paires = d.statut.startsWith('a_')
    ? [['Adresse à auditer', j.lien], ['Ce que l’utilisateur veut faire', j.tache === 'autre' ? j.autre : TACHES[j.tache] || j.tache || j.autre], ['Appareil', APPAREILS[j.appareil] || j.appareil], ['Captures jointes', j.nombreCaptures || '']]
    : [['Projet', j.prestation || d.quoi], ['Taille estimée', j.volume && `${j.volume} écrans`], ['Complexité', j.complexite], ['À créer', j.existant], ['Délai souhaité', j.delai], ['Prix annoncé sur le site', j.fourchette && `${j.fourchette} FCFA`], ['Lien', j.lien]]
  return paires.filter(([, v]) => v)
}

const ONDE = 'M0 10 Q6.25 2 12.5 10 T25 10 T37.5 10 T50 10 T62.5 10 T75 10 T87.5 10 T100 10'
function Frise({ d }) {
  const noms = V.estAudit(d) ? V.ETAPES_AUDIT : V.ETAPES_PROJET, ici = V.etapeDe(d)
  const plein = Math.min(100, (ici / (noms.length - 1)) * 100), id = `onde-${d.id}`
  return (
    <div className="ad-frise">
      <svg className="ad-onde" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <defs><clipPath id={id}><rect x="0" y="0" width={plein} height="20" /></clipPath></defs>
        <path d={ONDE} className="fond" /><path d={ONDE} className="plein" clipPath={`url(#${id})`} />
      </svg>
      <ol>{noms.map((n, k) => <li key={n} className={k < ici ? 'fait' : k === ici ? 'ici' : ''} aria-current={k === ici ? 'step' : undefined}><i />{n}</li>)}</ol>
    </div>
  )
}

/* ---------- le dossier ---------- */
function Dossier({ d, demande, echanges, tarifs, outils, aller, prevenir, garderPoints }) {
  const s = R.S[d.statut], audit = s[0] === 'audits', deux = demande?.donnees?.appareil === 'deux'
  const f = R.actionsDe({ ...d, deux }, tarifs, outils)
  const [points, setPoints] = useState(d.points)
  useEffect(() => { setPoints(d.points) }, [d.id, d.points])
  const vue = d.statut === 'a_cours' ? R.actionsDe({ ...d, points }, tarifs, outils) : f
  const j = demande?.donnees || {}
  const paires = demande ? demandeEnClair(d, j) : []
  const pieces = j.pieces || []
  const q = V.qui(d)
  const [principale, ...autres] = vue.actions
  const repondre = (c, k) => outils.modale({
    kicker: `${R.nomDe(d)} · ${c.screen}`, titre: 'Répondre au commentaire', texte: c.text, ok: 'Envoyer et marquer traité', champs: [['Votre réponse', '', 3]],
    fait: (v) => outils.faire({ commentaires: d.commentaires.map((x, n) => (n === k ? { ...x, done: true } : x)) }, `Sur « ${c.screen} » : ${v[0]}`, 'message', 'Commentaire traité.'),
  })
  return (
    <>
      {!V.FINIS.includes(d.statut) || V.estLivre(d) ? <section className="ad-tuile ad-etapes"><p className="ad-tt">Où en est le projet</p><Frise d={d} /></section> : null}
      <div className="ad-bento">
        <div className="ad-col s8">
          {d.statut === 'retours' && (
            <section className="ad-tuile">
              <p className="ad-tt">Ses commentaires</p>
              {d.commentaires.map((c, k) => (
                <div className="ad-paire" key={k}>
                  <div><strong>{c.screen}</strong><br /><span className="ad-gris">{c.text}</span></div>
                  {c.done ? <span className="ad-puce ad-p-livre">traité</span> : <button type="button" className="ad-b ad-petitb" onClick={() => repondre(c, k)}>Répondre</button>}
                </div>
              ))}
            </section>
          )}
          {d.statut === 'a_cours' && (
            <section className="ad-tuile">
              <p className="ad-tt">Ce que vous avez trouvé</p>
              {points.map((x, k) => (
                <label key={k}>Point {k + 1}
                  <input value={x} placeholder="Écrivez le problème vu" onChange={(e) => setPoints(points.map((p, n) => (n === k ? e.target.value : p)))} onBlur={() => garderPoints(d, points)} />
                </label>
              ))}
            </section>
          )}
          {j.besoin && <section className="ad-tuile"><p className="ad-tt">Ce que veut {R.nomDe(d)}</p><blockquote>« {j.besoin} »</blockquote></section>}
          {!audit && d.version > 0 && (
            <section className="ad-tuile">
              <p className="ad-tt">Devis · version {d.version}</p>
              <dl className="ad-dl">
                {d.lignes.map((l, k) => [<dt key={'t' + k}>{l.n}</dt>, <dd key={'d' + k}>{l.prix === undefined ? R.NOMS_NIVEAUX[l.lv] : F(l.prix)}</dd>])}
                {d.terrain && [<dt key="te">Recherche terrain (1 jour)</dt>, <dd key="td">inclus</dd>]}
                {d.tests && [<dt key="se">Test avec 5 utilisateurs</dt>, <dd key="sd">inclus</dd>]}
                <dt className="total">Total</dt><dd className="total">{F(d.total)}</dd>
              </dl>
            </section>
          )}
          {(paires.length > 0 || pieces.length > 0) && (
            <section className="ad-tuile">
              <p className="ad-tt">La demande</p>
              <dl className="ad-dl">{paires.map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={k + 'v'}>{v}</dd>])}</dl>
              <Pieces pieces={pieces} prevenir={prevenir} />
            </section>
          )}
        </div>
        <div className="ad-col s4">
          <section className={`ad-tuile ${q === 'moi' ? 'ad-noir' : ''}`}>
            <p className="ad-tt">{q === 'moi' ? 'À vous' : q === 'client' ? `Chez ${R.nomDe(d)}` : 'Terminé'}</p>
            {q !== 'moi' && <p className="ad-fort">{s[1]}.</p>}
            {q === 'moi' && <h2>{principale ? `${principale.label}.` : s[1]}</h2>}
            <p className={q === 'moi' ? '' : 'ad-gris'}>{vue.texte}</p>
            {vue.gros && <p className="ad-gros">{vue.gros}{vue.note && <small>{vue.note}</small>}</p>}
            {d.statut === 'maquettes' && d.question && <p>« {d.question[0]} »</p>}
            <div className="ad-rang">
              {principale && <button type="button" className={`ad-b ${q === 'moi' ? 'ad-blanc' : 'ad-plein'}`} disabled={principale.off} onClick={principale.run}>{principale.label}</button>}
            </div>
            {autres.length > 0 && <div className="ad-petits">{autres.map((a) => <button type="button" key={a.label} className="ad-lien" disabled={a.off} onClick={a.run}>{a.label}</button>)}</div>}
          </section>
          <section className="ad-tuile">
            <p className="ad-tt">{R.nomDe(d)}</p>
            <dl className="ad-dl">
              {d.telephone && [<dt key="w">WhatsApp</dt>, <dd key="wv"><a href={`https://wa.me/${V.numeroWa(d.telephone)}`} target="_blank" rel="noreferrer">{d.telephone}</a></dd>]}
              <dt>E-mail</dt><dd><a href={`mailto:${d.email}`}>{d.email}</a></dd>
            </dl>
            <div className="ad-rang">
              <button type="button" className="ad-b ad-petitb" onClick={() => aller(`client/${encodeURIComponent(d.email)}`)}><Ic n="clients" />Sa fiche</button>
              <a className="ad-b ad-petitb" href={V.lienEspace(d)} target="_blank" rel="noreferrer">Son espace</a>
            </div>
          </section>
          <section className="ad-tuile">
            <p className="ad-tt">Ce qui s’est passé</p>
            <ol className="ad-fil">
              {echanges.map((e) => <li key={e.id}>{e.auteur === 'client' && e.genre === 'message' ? <>« {e.texte} »</> : e.texte}<small>{e.auteur === 'aira' ? 'AIRA' : R.nomDe(d)} · {R.quand(e.cree)}</small></li>)}
              <li>Demande reçue<small>{jourCourt(d.cree)}</small></li>
            </ol>
          </section>
        </div>
      </div>
    </>
  )
}

function Editeur({ d, demande, tarifs, outils, envoyer }) {
  const [br, setBr] = useState(() => R.lignesDeDepart(d, demande))
  const total = R.totalDevis(br, tarifs), [bas, haut] = R.bornes(d.fourchette)
  const ecrans = br.lignes.filter((l) => l.prix === undefined).length
  const changerLigne = (i, patch) => setBr({ ...br, lignes: br.lignes.map((l, k) => (k === i ? { ...l, ...patch } : l)) })
  const note = !haut ? null : total > haut ? ['haut', 'Plus cher que le prix annoncé sur le site : expliquez pourquoi au client.'] : total < bas ? ['bas', 'Moins cher que le prix annoncé sur le site.'] : ['ok', 'Dans le prix annoncé sur le site.']
  const valider = () => outils.modale({
    kicker: R.nomDe(d), titre: 'Envoyer ce devis ?', ok: 'Oui, envoyer',
    texte: `${F(total)} pour ${ecrans} écrans. ${R.nomDe(d)} le voit dans son espace ; le prix devient fixe.`,
    champs: [['Mot au client', haut && total > haut ? '' : 'Bonjour, voici votre devis détaillé.', 3]],
    fait: (v) => envoyer(br, total, v[0]),
  })
  const bascule = (actif, label, clic) => <button type="button" key={label} className={`ad-choix ${actif ? 'on' : ''}`} aria-pressed={actif} onClick={clic}>{actif ? '✓ ' : '+ '}{label}</button>
  return (
    <div className="ad-bento">
      <section className="ad-tuile s8">
        <p className="ad-tt">Les écrans</p>
        <p className="ad-gris ad-aide">Un écran = une page : accueil, catalogue, contact… Choisissez son niveau, le prix suit vos tarifs.</p>
        {br.lignes.map((l, i) => (
          <div className="ad-ecran" key={i}>
            <input value={l.n} aria-label="Nom de l’écran" onChange={(e) => changerLigne(i, { n: e.target.value })} />
            {l.prix === undefined && <span className="ad-niveaux">{R.NOMS_NIVEAUX.map((n, k) => <button type="button" key={n} className={`ad-choix ${l.lv === k ? 'on' : ''}`} aria-pressed={l.lv === k} onClick={() => changerLigne(i, { lv: k })}>{n}</button>)}</span>}
            <strong>{F(R.prixLigne(l, tarifs))}</strong>
            <button type="button" className="ad-x" aria-label="Retirer cette ligne" onClick={() => setBr({ ...br, lignes: br.lignes.filter((_, k) => k !== i) })}>×</button>
          </div>
        ))}
        <button type="button" className="ad-b ad-petitb" onClick={() => setBr({ ...br, lignes: [...br.lignes, { n: 'Nouvel écran', lv: 0 }] })}>+ Ajouter un écran</button>
        <p className="ad-tt" style={{ marginTop: 22 }}>En plus</p>
        <div className="ad-rang">
          {bascule(br.terrain, 'Recherche terrain (1 jour)', () => setBr({ ...br, terrain: !br.terrain }))}
          {bascule(br.tests, 'Test avec 5 utilisateurs', () => setBr({ ...br, tests: !br.tests }))}
          {R.A_CREER.map(([, n, prix]) => {
            const la = br.lignes.some((l) => l.n === n && l.prix !== undefined)
            return bascule(la, n, () => setBr({ ...br, lignes: la ? br.lignes.filter((l) => !(l.n === n && l.prix !== undefined)) : [...br.lignes, { n, prix }] }))
          })}
        </div>
      </section>
      <section className="ad-tuile s4 ad-collant">
        <p className="ad-tt">Prix total · {ecrans} écrans</p>
        <p className="ad-somme">{F(total)}</p>
        <dl className="ad-dl"><dt>Pour commencer</dt><dd>{F(total / 2)}</dd><dt>À la fin</dt><dd>{F(total - Math.round(total / 2))}</dd></dl>
        {d.fourchette && <p className="ad-gris">Prix annoncé sur le site : {d.fourchette} FCFA</p>}
        {note && <p className={`ad-avis ad-avis-${note[0]}`}>{note[1]}</p>}
        <button type="button" className="ad-b ad-plein ad-large" disabled={!br.lignes.length || !total} onClick={valider}>Envoyer ce devis</button>
      </section>
    </div>
  )
}

function Reglages({ tarifs, outils, enregistrer, prevenir }) {
  const [br, setBr] = useState(tarifs)
  const valider = () => {
    if (R.TARIFS.some(([k]) => !Number(br[k]))) return prevenir('Un tarif est vide : rien n’est enregistré.', true)
    outils.modale({ kicker: 'Réglages', titre: 'Changer les tarifs ?', texte: 'Les devis déjà envoyés gardent leur prix.', ok: 'Oui, enregistrer', champs: [], fait: () => enregistrer(Object.fromEntries(R.TARIFS.map(([k]) => [k, Number(br[k])]))) })
  }
  return (
    <section className="ad-tuile ad-reglages">
      <div className="ad-champs">
        {R.TARIFS.map(([k, label]) => <label key={k}>{label}<input inputMode="numeric" value={br[k]} onChange={(e) => setBr({ ...br, [k]: e.target.value.replace(/\D/g, '') })} /></label>)}
      </div>
      <button type="button" className="ad-b ad-plein" onClick={valider}>Enregistrer les tarifs</button>
    </section>
  )
}

function Note({ initiale, enregistrer, nom }) {
  const [note, setNote] = useState(initiale)
  return (
    <section className="ad-tuile">
      <p className="ad-tt">Notes privées</p>
      <p className="ad-gris ad-aide">{nom} ne les voit pas.</p>
      <textarea rows="5" aria-label="Notes privées" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ce qu’il faut retenir sur cette personne…" />
      <button type="button" className="ad-b ad-plein" disabled={note === initiale} onClick={() => enregistrer(note)}>Enregistrer</button>
    </section>
  )
}

function Recu({ p, fermer }) {
  const num = `${new Date(p.date).getFullYear()}-${p.d.id.slice(0, 4).toUpperCase()}${p.type === 'Acompte' ? 'A' : 'S'}`
  const texte = `Reçu AIRA n° ${num} : ${p.type.toLowerCase()} de ${F(p.montant)} reçu le ${new Date(p.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} pour « ${p.d.quoi || p.d.prestation} ». Merci pour votre confiance.`
  const l = V.lienMessage(p.d, texte)
  return (
    <Voile titre={`Reçu ${num}`} fermer={fermer}>
      <div className="ad-recu">
        <div className="ad-recu-h"><img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="28" height="28" /><span>AIRA</span><span className="ad-gris">Reçu n° {num}</span></div>
        <dl className="ad-dl">
          <dt>Client</dt><dd>{R.nomDe(p.d)}</dd><dt>Projet</dt><dd>{p.d.quoi || p.d.prestation}</dd><dt>Pour</dt><dd>{p.type}</dd>
          <dt>Payé avec</dt><dd>{p.moyen}</dd><dt>Date</dt><dd>{new Date(p.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
          <dt className="total">Montant reçu</dt><dd className="total">{F(p.montant)}</dd>
        </dl>
      </div>
      <div className="ad-rang">
        <a className="ad-b ad-plein" href={l.href} target="_blank" rel="noreferrer"><Ic n="msg" />Envoyer à {R.nomDe(p.d)}</a>
        <button type="button" className="ad-b" onClick={() => window.print()}>Imprimer</button>
        <button type="button" className="ad-b" onClick={fermer}>Fermer</button>
      </div>
    </Voile>
  )
}

function Palette({ dossiers, aller, fermer }) {
  const [q, setQ] = useState('')
  const clients = [...new Map(dossiers.map((d) => [d.email, d])).values()].filter((d) => q.trim() && contient(q, d.prenom, d.email, d.telephone, String(d.telephone || '').replace(/\D/g, '')))
  const ds = dossiers.filter((d) => q.trim() && contient(q, d.prenom, d.email, d.quoi, d.prestation))
  const moi = dossiers.filter((d) => V.qui(d) === 'moi')
  const res = q.trim()
    ? [...clients.slice(0, 5).map((d) => ({ cle: 'c' + d.email, ic: 'clients', titre: R.nomDe(d), sous: [d.email, d.telephone].filter(Boolean).join(' · '), vers: `client/${encodeURIComponent(d.email)}`, groupe: 'Clients' })),
      ...ds.slice(0, 6).map((d) => ({ cle: 'd' + d.id, ic: 'dossiers', titre: `${R.nomDe(d)} · ${d.quoi || d.prestation}`, sous: R.S[d.statut][1], vers: `dossier/${d.id}`, groupe: 'Dossiers' }))]
    : moi.slice(0, 6).map((d) => ({ cle: 'm' + d.id, ic: 'dossiers', titre: `${R.nomDe(d)} · ${R.S[d.statut][1]}`, sous: d.quoi || d.prestation, vers: `dossier/${d.id}`, groupe: 'À vous en ce moment' }))
  const ouvrir = (r) => { fermer(); aller(r.vers) }
  return (
    <Voile titre="Recherche rapide" fermer={fermer}>
      <form onSubmit={(e) => { e.preventDefault(); if (res[0]) ouvrir(res[0]) }}>
        <label className="ad-recherche grande"><Ic n="cherche" /><span className="ad-vh">Chercher</span><input autoFocus type="search" placeholder="Un client, un projet, un numéro…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </form>
      <div className="ad-resultats">
        {res.map((r, k) => [
          (k === 0 || res[k - 1].groupe !== r.groupe) && <p className="ad-tt" key={'g' + r.cle}>{r.groupe}</p>,
          <button type="button" className="ad-res" key={r.cle} onClick={() => ouvrir(r)}><Ic n={r.ic} /><span><b>{r.titre}</b><small>{r.sous}</small></span></button>,
        ])}
        {!res.length && <p className="ad-gris" style={{ marginTop: 14 }}>{q.trim() ? 'Rien trouvé.' : 'Rien ne vous attend.'}</p>}
      </div>
      <p className="ad-gris ad-aide">Astuce : Ctrl K ouvre cette recherche depuis n’importe quelle page.</p>
    </Voile>
  )
}

const Cherche = ({ valeur, changer, place }) => (
  <label className="ad-recherche"><Ic n="cherche" /><span className="ad-vh">{place}</span><input type="search" placeholder={place} value={valeur} onChange={(e) => changer(e.target.value)} /></label>
)
const Filtre = ({ options, choix, changer, nom }) => (
  <div className="ad-filtre"><FiltreLiquide variante="admin" nom={nom} options={options.map(([k, l, n]) => [k, n === undefined ? l : <>{l}<small>{n}</small></>])} choix={choix} onChoix={changer} /></div>
)

/* ---------- l'espace ---------- */
const GROUPES = [
  ['Pilotage', [['', 'Tableau de bord', <Ic n="jour" key="i" />], ['statistiques', 'Statistiques', <Ic n="stats" key="i" />]]],
  ['Travail', [['dossiers', 'Dossiers', <Ic n="dossiers" key="i" />], ['clients', 'Clients', <Ic n="clients" key="i" />], ['paiements', 'Paiements', <Ic n="paiements" key="i" />]]],
  ['Site', [['etudes', 'Études de cas', <Ic n="etudes" key="i" />], ['reglages', 'Réglages', <Ic n="reglages" key="i" />]]],
]
const NOMS = { '': 'Tableau de bord', statistiques: 'Statistiques', dossiers: 'Dossiers', clients: 'Clients', paiements: 'Paiements', etudes: 'Études de cas', reglages: 'Réglages' }
const ANCIENNES = { demandes: 'moi', devis: 'tous', projets: 'tous', audits: 'tous', contenu: null }

export default function Admin() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [acces, setAcces] = useState(() => (lire('session', false) ? 'verif' : 'entree'))
  const [donnees, setDonnees] = useState(null)
  const [panne, setPanne] = useState(false)
  const [fenetre, setFenetre] = useState(null)
  const [avis, setAvis] = useState(null)
  const [filtres, setFiltres] = useState({ dossiers: 'tous', clients: 'tous', paiements: 'tous', etudes: 'tous', stats: '6' })
  const [recherches, setRecherches] = useState({ dossiers: '', clients: '', paiements: '' })
  const filtrer = (p) => (v) => setFiltres((f) => ({ ...f, [p]: v }))
  const chercher = (p) => (v) => setRecherches((r) => ({ ...r, [p]: v }))

  const [, , pageBrute = '', cle = '', sous = ''] = pathname.split('/')
  const page = pageBrute === 'contenu' ? 'etudes' : pageBrute in ANCIENNES ? 'dossiers' : pageBrute
  const aller = useCallback((chemin) => navigate(`/admin${chemin ? `/${chemin}` : ''}`), [navigate])
  const prevenir = useCallback((texte, erreur) => setAvis({ texte, erreur }), [])
  useEffect(() => {
    if (!avis || avis.erreur) return undefined
    const t = setTimeout(() => setAvis(null), 4000)
    return () => clearTimeout(t)
  }, [avis])
  const fermer = useCallback(() => setFenetre(null), [])
  useEffect(() => { setFenetre(null); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { document.title = 'Administration · AIRA' }, [pathname])
  // les anciennes adresses (Demandes, Devis, Projets, Audits) mènent aux Dossiers, déjà filtrés
  useEffect(() => { if (pageBrute in ANCIENNES && ANCIENNES[pageBrute]) setFiltres((f) => ({ ...f, dossiers: ANCIENNES[pageBrute] })) }, [pageBrute])
  useEffect(() => {
    const touche = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && acces === 'oui') { e.preventDefault(); setFenetre({ genre: 'palette' }) } }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [acces])

  const charger = useCallback(async () => {
    try {
      const tout = await api.toutLire()
      // Un devis resté 7 jours sans réponse expire.
      const perimes = tout.dossiers.filter(R.expire)
      for (const d of perimes) Object.assign(d, await api.changer(d, { statut: 'expire' }))
      setDonnees(tout); setPanne(false)
    } catch (e) {
      if (e.message === 'session') setAcces('entree')
      else setPanne(true)
    }
  }, [])
  useEffect(() => {
    if (acces !== 'verif') return
    api.suisAdmin().then((oui) => setAcces(oui ? 'oui' : 'non')).catch((e) => (e.message === 'session' ? setAcces('entree') : setPanne(true)))
  }, [acces])
  // Les réponses des clients arrivent sans recharger la page.
  useEffect(() => {
    if (acces !== 'oui') return undefined
    charger()
    const t = setInterval(charger, 30000)
    window.addEventListener('focus', charger)
    return () => { clearInterval(t); window.removeEventListener('focus', charger) }
  }, [acces, charger])

  const sortir = () => { deconnecter(); setDonnees(null); setAcces('entree') }
  const parDemande = useMemo(() => new Map((donnees?.demandes || []).map((x) => [x.id, x])), [donnees])

  if (acces === 'entree') return <Entree surEntree={() => setAcces('verif')} />
  if (acces === 'non') {
    return <div className="ad ad-entree"><div className="ad-tuile"><h1>Accès réservé</h1><p className="ad-gris">Cette adresse n’a pas accès à l’administration.</p><button type="button" className="ad-b ad-plein" onClick={sortir}>Changer d’adresse</button></div></div>
  }
  if (!donnees) return <div className="ad ad-entree"><p className="ad-gris">{panne ? 'La base ne répond pas. Vérifiez votre connexion puis rechargez la page.' : 'Chargement…'}</p></div>

  const { dossiers, echanges, etudes, notes } = donnees
  const tarifs = donnees.tarifs
  const moi = dossiers.filter((x) => V.qui(x) === 'moi'), chez = dossiers.filter((x) => V.qui(x) === 'client')
  const d = page === 'dossier' ? dossiers.find((x) => x.id === cle) : null
  const pays = V.paiementsDe(dossiers, echanges)
  const ordre = (a, b) => ['moi', 'client', 'fini'].indexOf(V.qui(a)) - ['moi', 'client', 'fini'].indexOf(V.qui(b)) || new Date(b.cree) - new Date(a.cree)

  const agir = async (travail, confirmation) => {
    try {
      await travail()
      if (confirmation) prevenir(confirmation)
      return true
    } catch (e) {
      prevenir(e.message === 'change' ? 'Le client vient d’agir sur ce dossier. Regardez la nouvelle étape.' : 'Rien n’a été enregistré. Vérifiez la connexion puis réessayez.', true)
      return false
    } finally {
      await charger()
      setFenetre(null)
    }
  }
  const etude = (titre, solution) => setFenetre({
    kicker: 'Études de cas', titre: 'Publier une étude de cas', texte: 'Elle s’affiche sur la page Travaux. Vérifiez que le client est d’accord.', ok: 'Publier',
    champs: [['Titre', titre || '', 1], ['Le problème', '', 2], ['La solution', solution || '', 2]],
    fait: (v) => agir(async () => { await api.ajouterEtude({ titre: v[0], probleme: v[1], solution: v[2] }); aller('etudes') }, 'Étude de cas publiée.'),
  })
  const outils = {
    modale: setFenetre,
    editer: () => aller(`dossier/${d.id}/devis`),
    // chaque message laissé dans l'espace du client peut aussi partir sur WhatsApp
    faire: async (patch, texte, genre, confirmation) => {
      const ok = await agir(async () => {
        if (Object.keys(patch).length) await api.changer(d, patch)
        if (texte) await api.ecrireEchange(d, texte, genre)
      }, confirmation)
      if (ok && texte && genre === 'message') setFenetre({ genre: 'prevenir', d, texte, fait: confirmation })
    },
    etude,
  }
  const RELANCES = {
    envoye: (x) => `avez-vous pu regarder votre devis de ${F(x.total)} ? Je reste disponible si vous avez une question.`,
    a_devis: (x) => `avez-vous pu regarder le devis de votre audit (${F(x.total)}) ?`,
    acompte: (x) => `votre projet démarre dès l’acompte de ${F(x.total / 2)}.`,
    a_acompte: () => 'votre audit commence dès l’acompte.',
    question: () => 'avez-vous vu ma question ? Votre réponse me permet de préparer le devis.',
    chez: () => 'avez-vous pu regarder vos maquettes ? Vos commentaires me permettront d’avancer.',
    solde: (x) => `il reste le solde de ${F(x.total - Math.round(x.total / 2))} pour recevoir vos fichiers.`,
    a_solde: (x) => `votre rapport est prêt, il reste le solde de ${F(x.total - Math.round(x.total / 2))}.`,
  }
  const relancer = (x) => setFenetre({ genre: 'prevenir', d: x, texte: `${R.prenomDe(x) ? `Bonjour ${R.prenomDe(x)}` : 'Bonjour'}, ${(RELANCES[x.statut] || (() => 'je reviens vers vous pour votre projet.'))(x)}` })

  const enTete = (titre, sous2, droite) => <div className="ad-entete"><div><h1>{titre}</h1>{sous2 && <p>{sous2}</p>}</div>{droite}</div>
  const ligneDossier = (x, client = true) => (
    <tr key={x.id} onClick={() => aller(`dossier/${x.id}`)}>
      {client && <td><b>{R.nomDe(x)}</b></td>}
      <td>{x.quoi || x.prestation}</td><td>{R.S[x.statut][1]}</td><td><Puce d={x} /></td>
      <td className="d">{x.total ? F(x.total) : '—'}</td>
      <td className="d"><button type="button" className="ad-b ad-petitb" onClick={(e) => { e.stopPropagation(); aller(`dossier/${x.id}`) }}>Ouvrir</button></td>
    </tr>
  )
  const table = (lignes, client = true, vide = 'Aucun dossier ne correspond.') => lignes.length
    ? <div className="ad-cadre"><table className="ad-table"><thead><tr>{client && <th>Client</th>}<th>Projet</th><th>Où en est-il ?</th><th>Statut</th><th className="d">Montant</th><th className="d"><span className="ad-vh">Action</span></th></tr></thead><tbody>{lignes.map((x) => ligneDossier(x, client))}</tbody></table></div>
    : <div className="ad-cadre"><p className="ad-vide">{vide}</p></div>

  let section = page, chemin = NOMS[page] ?? '', corps = null, retour = null

  if (page === '') {
    const [premier, ...ensuite] = [...moi].sort(ordre)
    const surv = V.aSurveiller(dossiers), enCours = dossiers.filter((x) => R.S[x.statut][0] === 'projets' && x.statut !== 'livre').length
    const mois = V.cleMois(Date.now()), ceMois = pays.filter((p) => V.cleMois(p.date) === mois).reduce((s, p) => s + p.montant, 0)
    const fp = premier ? R.actionsDe(premier, tarifs, { ...outils, editer: () => aller(`dossier/${premier.id}/devis`) }) : null
    const recents = [...echanges].sort((a, b) => b.id - a.id).slice(0, 6)
    const nomDe = (id) => R.nomDe(dossiers.find((x) => x.id === id) || {})
    const nb = ['Tout est à jour', 'Une chose à faire', 'Deux choses à faire', 'Trois choses à faire'][moi.length] || `${moi.length} choses à faire`
    corps = (
      <>
        {enTete('Bonjour.', `${nb}. Le reste attend vos clients.`)}
        <div className="ad-bento">
          <button type="button" className="ad-tuile ad-kpi s3" onClick={() => { filtrer('dossiers')('moi'); aller('dossiers') }}><span className="ad-tt">À vous</span><span className="ad-v">{moi.length}</span><span className="ad-n">{moi.length > 1 ? 'actions' : 'action'} à faire</span></button>
          <button type="button" className="ad-tuile ad-kpi s3" onClick={() => { filtrer('dossiers')('client'); aller('dossiers') }}><span className="ad-tt">Chez vos clients</span><span className="ad-v">{chez.length}</span><span className="ad-n">en attente de leur réponse</span></button>
          <button type="button" className="ad-tuile ad-kpi s3" onClick={() => aller('paiements')}><span className="ad-tt">Encaissé en {V.nomMois(mois)}</span><span className="ad-v">{F(ceMois)}</span><span className="ad-n">voir les paiements</span></button>
          <button type="button" className="ad-tuile ad-kpi s3" onClick={() => aller('statistiques')}><span className="ad-tt">À encaisser</span><span className="ad-v">{F(dossiers.reduce((s, x) => s + R.aEncaisser(x), 0))}</span><span className="ad-n">acomptes et soldes à venir</span></button>
          <div className="ad-col s8">
            {premier ? (
              <section className="ad-tuile ad-noir">
                <p className="ad-tt">D’abord</p>
                <h2>{fp.actions[0]?.label || R.S[premier.statut][1]} · {R.nomDe(premier)}</h2>
                <p>{premier.quoi || premier.prestation}. {fp.texte}</p>
                <div className="ad-rang">
                  <button type="button" className="ad-b ad-blanc" onClick={() => aller(`dossier/${premier.id}`)}>Ouvrir le dossier</button>
                </div>
              </section>
            ) : <section className="ad-tuile"><p className="ad-tt">D’abord</p><p className="ad-gris">Rien ne vous attend. Vos clients ont la main.</p></section>}
            <section className="ad-tuile">
              <p className="ad-tt">Ensuite</p>
              {ensuite.length ? ensuite.slice(0, 8).map((x) => <div className="ad-ligne" key={x.id}><div><b>{R.S[x.statut][1]} · {R.nomDe(x)}</b><span>{x.quoi || x.prestation}{x.statut === 'nouveau' ? ` · ${R.delaiRestant(x)}` : ''}</span></div><button type="button" className="ad-b ad-petitb" onClick={() => aller(`dossier/${x.id}`)}>Ouvrir</button></div>)
                : <p className="ad-gris">Rien d’autre pour l’instant.</p>}
            </section>
          </div>
          <div className="ad-col s4">
            <section className="ad-tuile">
              <p className="ad-tt"><Ic n="alerte" />À surveiller</p>
              {surv.map((o) => <div className="ad-ligne" key={o.d.id + o.titre}><div><b>{o.titre}</b><span>{o.sous}</span></div><button type="button" className="ad-b ad-petitb" onClick={() => (o.relancer ? relancer(o.d) : aller(`dossier/${o.d.id}`))}>{o.relancer ? 'Relancer' : 'Ouvrir'}</button></div>)}
              {!surv.length && <p className="ad-gris">Rien d’urgent.</p>}
              <div className="ad-places"><span>Projets en cours</span><b>{enCours} sur 3 places</b><span className="ad-jauge">{[0, 1, 2].map((k) => <i key={k} className={k < enCours ? 'pris' : ''} />)}</span></div>
            </section>
            <section className="ad-tuile">
              <p className="ad-tt">Chez vos clients</p>
              {chez.slice(0, 6).map((x) => <div className="ad-ligne" key={x.id}><div><b>{R.nomDe(x)} · {R.S[x.statut][1]}</b><span>{x.quoi || x.prestation}{x.total ? ` · ${F(x.total)}` : ''}</span></div><button type="button" className="ad-b ad-petitb" onClick={() => relancer(x)}>Relancer</button></div>)}
              {!chez.length && <p className="ad-gris">Personne n’attend de réponse.</p>}
            </section>
            <section className="ad-tuile">
              <p className="ad-tt">Activité récente</p>
              <ol className="ad-fil">{recents.map((e) => <li key={e.id}><b>{nomDe(e.dossier_id)}</b> · {e.texte.length > 80 ? e.texte.slice(0, 78) + '…' : e.texte}<small>{e.auteur === 'aira' ? 'AIRA' : 'Le client'} · {R.quand(e.cree)}</small></li>)}</ol>
              {!recents.length && <p className="ad-gris">Rien pour l’instant.</p>}
            </section>
          </div>
        </div>
      </>
    )
  } else if (page === 'statistiques') {
    const n = Number(filtres.stats), s = V.statistiques(dossiers, echanges, n), max = Math.max(1, ...s.parMois.map((m) => m.total))
    const etapes = [['Demandes reçues', s.demandes], ['Devis envoyés', s.envoyes], ['Devis acceptés', s.acceptes], ['Projets livrés', s.livres]]
    const maxc = Math.max(1, ...s.cats.map((c) => c[1]))
    corps = (
      <>
        {enTete('Statistiques', `De ${V.nomMois(s.debut)} à ${V.nomMois(V.cleMois(Date.now()))}, calculées sur vos dossiers.`)}
        <div className="ad-outils"><Filtre nom="Période" options={[['3', '3 derniers mois'], ['6', '6 derniers mois'], ['12', '12 derniers mois']]} choix={filtres.stats} changer={filtrer('stats')} /></div>
        <div className="ad-bento">
          <div className="ad-tuile ad-kpi s3"><span className="ad-tt">Encaissé</span><span className="ad-v">{F(s.encaisse)}</span><span className="ad-n">en {n} mois</span></div>
          <div className="ad-tuile ad-kpi s3"><span className="ad-tt">Devis acceptés</span><span className="ad-v">{s.envoyes ? `${s.taux} %` : '—'}</span><span className="ad-n">{s.acceptes} sur {s.envoyes} envoyés</span></div>
          <div className="ad-tuile ad-kpi s3"><span className="ad-tt">Panier moyen</span><span className="ad-v">{s.panier ? F(s.panier) : '—'}</span><span className="ad-n">par projet accepté</span></div>
          <div className="ad-tuile ad-kpi s3"><span className="ad-tt">À encaisser</span><span className="ad-v">{F(s.aEncaisser)}</span><span className="ad-n">acomptes et soldes à venir</span></div>
          <section className="ad-tuile s8">
            <p className="ad-tt">Encaissé par mois</p>
            <div className="ad-histo" role="img" aria-label={`Encaissé par mois : ${s.parMois.map((m) => `${m.nom} ${F(m.total)}`).join(', ')}`}>
              {s.parMois.map((m, k) => <div className="ad-hcol" key={m.c}><span className="ad-hv">{m.total ? `${Math.round(m.total / 1000)} k` : '0'}</span><span className={`ad-hb ${k === s.parMois.length - 1 ? 'ici' : ''}`} style={{ height: Math.max(3, Math.round((m.total / max) * 140)) }} /><span className="ad-hm">{m.nom.slice(0, 4)}{m.nom.length > 4 ? '.' : ''}</span></div>)}
            </div>
          </section>
          <section className="ad-tuile s4">
            <p className="ad-tt">Vos délais</p>
            <div className="ad-delai"><span className="ad-v">{s.reponse === null ? '—' : s.reponse < 48 ? `${Math.round(s.reponse)} h` : `${Math.round(s.reponse / 24)} jours`}</span><span className="ad-n">pour répondre à une demande, en moyenne</span></div>
            <div className="ad-delai"><span className="ad-v">{s.livraison === null ? '—' : `${Math.round(s.livraison)} jours`}</span><span className="ad-n">de la demande à la livraison, en moyenne</span></div>
            <p className="ad-gris ad-aide">Votre site promet une réponse sous 24 h.</p>
          </section>
          <section className="ad-tuile s7">
            <p className="ad-tt">De la demande à la livraison</p>
            {etapes.map(([l, v]) => <div className="ad-hbar" key={l}><span>{l}</span><span className="ad-hp"><span style={{ width: `${s.pct(v, s.demandes)}%` }} /></span><b>{v}</b><span className="ad-gris">{s.pct(v, s.demandes)} %</span></div>)}
          </section>
          <section className="ad-tuile s5">
            <p className="ad-tt">Ce qu’on vous demande</p>
            {s.cats.map(([c, v]) => <div className="ad-hbar court" key={c}><span>{c}</span><span className="ad-hp clair"><span style={{ width: `${(v / maxc) * 100}%` }} /></span><b>{v}</b></div>)}
            {!s.cats.length && <p className="ad-gris">Aucune demande sur la période.</p>}
          </section>
        </div>
      </>
    )
  } else if (page === 'dossiers') {
    const f = filtres.dossiers, q = recherches.dossiers
    const tous = [...dossiers].sort(ordre), compte = (k) => (k === 'tous' ? tous.length : tous.filter((x) => V.qui(x) === k).length)
    const lignes = tous.filter((x) => (f === 'tous' || V.qui(x) === f) && contient(q, x.prenom, x.email, x.quoi, x.prestation, x.telephone))
    corps = (
      <>
        {enTete('Dossiers', 'Un projet par ligne. Ceux qui vous attendent en premier.')}
        <div className="ad-outils">
          <Filtre nom="Filtrer les dossiers" options={[['tous', 'Tous', compte('tous')], ['moi', 'À vous', compte('moi')], ['client', 'Chez le client', compte('client')], ['fini', 'Terminés', compte('fini')]]} choix={f} changer={filtrer('dossiers')} />
          <Cherche valeur={q} changer={chercher('dossiers')} place="Chercher un client, un projet…" />
        </div>
        {table(lignes)}
      </>
    )
  } else if (page === 'clients') {
    const f = filtres.clients, q = recherches.clients
    const gens = [...new Map([...dossiers].sort((a, b) => new Date(b.cree) - new Date(a.cree)).map((x) => [x.email, x])).values()]
      .map((der) => { const L = dossiers.filter((x) => x.email === der.email); return { der, L, paye: pays.filter((p) => p.d.email === der.email).reduce((s, p) => s + p.montant, 0), cours: L.some((x) => V.qui(x) !== 'fini') } })
    const cours = gens.filter((g) => g.cours).length
    const lignes = gens.filter((g) => (f === 'tous' || (f === 'cours') === g.cours) && contient(q, g.der.prenom, g.der.email, g.der.telephone, String(g.der.telephone || '').replace(/\D/g, '')))
    corps = (
      <>
        {enTete('Clients', 'Une personne par ligne : ses projets, ce qu’elle a payé, comment la joindre.')}
        <div className="ad-outils">
          <Filtre nom="Filtrer les clients" options={[['tous', 'Tous', gens.length], ['cours', 'Projet en cours', cours], ['anciens', 'Anciens clients', gens.length - cours]]} choix={f} changer={filtrer('clients')} />
          <Cherche valeur={q} changer={chercher('clients')} place="Chercher un nom, un numéro…" />
        </div>
        {lignes.length ? (
          <div className="ad-cadre"><table className="ad-table">
            <thead><tr><th>Nom</th><th>WhatsApp</th><th>Projets</th><th>Dernier projet</th><th>Statut</th><th className="d">Payé au total</th><th className="d"><span className="ad-vh">Action</span></th></tr></thead>
            <tbody>{lignes.map((g) => (
              <tr key={g.der.email} onClick={() => aller(`client/${encodeURIComponent(g.der.email)}`)}>
                <td><span className="ad-nom"><span className="ad-av">{(R.nomDe(g.der)[0] || '?').toUpperCase()}</span><b>{R.nomDe(g.der)}</b></span></td>
                <td>{g.der.telephone || '—'}</td><td>{g.L.length}</td><td>{g.der.quoi || g.der.prestation}</td><td><Puce d={g.der} /></td><td className="d">{F(g.paye)}</td>
                <td className="d"><button type="button" className="ad-b ad-petitb" onClick={(e) => { e.stopPropagation(); aller(`client/${encodeURIComponent(g.der.email)}`) }}>Voir la fiche</button></td>
              </tr>))}
            </tbody>
          </table></div>
        ) : <div className="ad-cadre"><p className="ad-vide">Aucun client ne correspond.</p></div>}
      </>
    )
  } else if (page === 'client') {
    section = 'clients'
    const email = decodeURIComponent(cle), siens = dossiers.filter((x) => x.email === email).sort(ordre)
    if (siens.length) {
      const x = siens[0], paye = pays.filter((p) => p.d.email === email).reduce((s, p) => s + p.montant, 0)
      const du = siens.reduce((s, y) => s + R.aEncaisser(y), 0)
      retour = ['Clients', 'clients']; chemin = `Clients / ${R.nomDe(x)}`
      const premier = siens.reduce((a, b) => (new Date(a.cree) < new Date(b.cree) ? a : b))
      corps = (
        <>
          {enTete(<span className="ad-nom"><span className="ad-av grand">{(R.nomDe(x)[0] || '?').toUpperCase()}</span>{R.nomDe(x)}</span>, `Premier projet le ${new Date(premier.cree).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`,
            <button type="button" className="ad-b" onClick={() => setFenetre({ genre: 'prevenir', d: x, texte: `Bonjour ${R.prenomDe(x)}, ` })}><Ic n="msg" />Lui écrire</button>)}
          <div className="ad-bento">
            <div className="ad-tuile ad-kpi s4"><span className="ad-tt">Projets</span><span className="ad-v">{siens.length}</span><span className="ad-n">{siens.filter((y) => V.qui(y) !== 'fini').length} en cours</span></div>
            <div className="ad-tuile ad-kpi s4"><span className="ad-tt">Payé au total</span><span className="ad-v">{F(paye)}</span><span className="ad-n">tous projets confondus</span></div>
            <div className="ad-tuile ad-kpi s4"><span className="ad-tt">Reste à payer</span><span className="ad-v">{F(du)}</span><span className="ad-n">sur les devis acceptés</span></div>
            <div className="s8">{table(siens, false)}</div>
            <div className="ad-col s4">
              <section className="ad-tuile"><p className="ad-tt">Coordonnées</p><dl className="ad-dl">{x.telephone && [<dt key="w">WhatsApp</dt>, <dd key="wv"><a href={`https://wa.me/${V.numeroWa(x.telephone)}`} target="_blank" rel="noreferrer">{x.telephone}</a></dd>]}<dt>E-mail</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></dl></section>
              <Note key={email} nom={R.nomDe(x)} initiale={notes.find((y) => y.email === email)?.note || ''} enregistrer={(note) => agir(() => api.ecrireNote(email, note), 'Note enregistrée.')} />
            </div>
          </div>
        </>
      )
    }
  } else if (page === 'paiements') {
    const f = filtres.paiements, q = recherches.paiements, mois = V.cleMois(Date.now())
    const ceMois = pays.filter((p) => V.cleMois(p.date) === mois)
    const lignes = pays.filter((p) => (f === 'tous' || p.type === f) && contient(q, p.d.prenom, p.d.email, p.d.quoi, p.d.prestation, p.moyen))
    const total = lignes.reduce((s, p) => s + p.montant, 0)
    corps = (
      <>
        {enTete('Paiements', 'Tout ce qui est entré, avec un reçu pour chaque paiement.')}
        <div className="ad-bento">
          <div className="ad-tuile ad-kpi s4"><span className="ad-tt">Encaissé en {V.nomMois(mois)}</span><span className="ad-v">{F(ceMois.reduce((s, p) => s + p.montant, 0))}</span><span className="ad-n">{ceMois.length} paiement{ceMois.length > 1 ? 's' : ''}</span></div>
          <div className="ad-tuile ad-kpi s4"><span className="ad-tt">Depuis le début</span><span className="ad-v">{F(pays.reduce((s, p) => s + p.montant, 0))}</span><span className="ad-n">{pays.length} paiement{pays.length > 1 ? 's' : ''}</span></div>
          <div className="ad-tuile ad-kpi s4"><span className="ad-tt">À encaisser</span><span className="ad-v">{F(dossiers.reduce((s, x) => s + R.aEncaisser(x), 0))}</span><span className="ad-n">acomptes et soldes à venir</span></div>
        </div>
        <div className="ad-outils">
          <Filtre nom="Filtrer les paiements" options={[['tous', 'Tous', pays.length], ['Acompte', 'Acomptes', pays.filter((p) => p.type === 'Acompte').length], ['Solde', 'Soldes', pays.filter((p) => p.type === 'Solde').length]]} choix={f} changer={filtrer('paiements')} />
          <Cherche valeur={q} changer={chercher('paiements')} place="Chercher un client, Wave…" />
        </div>
        <p className="ad-gris ad-aide">Acompte : la moitié payée pour commencer le projet. Solde : le reste, payé à la fin.</p>
        {lignes.length ? (
          <div className="ad-cadre"><table className="ad-table">
            <thead><tr><th>Date</th><th>Client</th><th>Projet</th><th>Type</th><th>Payé avec</th><th className="d">Montant</th><th className="d"><span className="ad-vh">Reçu</span></th></tr></thead>
            <tbody>{lignes.map((p) => (
              <tr key={p.d.id + p.type}><td>{jourCourt(p.date)}</td><td><b>{R.nomDe(p.d)}</b></td><td>{p.d.quoi || p.d.prestation}</td><td>{p.type}</td><td>{p.moyen}</td><td className="d">{F(p.montant)}</td>
                <td className="d"><button type="button" className="ad-b ad-petitb" onClick={() => setFenetre({ genre: 'recu', p })}>Reçu</button></td></tr>))}
            </tbody>
            <tfoot><tr><td colSpan="5"><b>{lignes.length} paiement{lignes.length > 1 ? 's' : ''}</b></td><td className="d"><b>{F(total)}</b></td><td /></tr></tfoot>
          </table></div>
        ) : <div className="ad-cadre"><p className="ad-vide">Aucun paiement pour l’instant.</p></div>}
      </>
    )
  } else if (d) {
    section = 'dossiers'
    const demande = parDemande.get(d.demande_id)
    if (sous === 'devis') {
      retour = ['Le dossier', `dossier/${d.id}`]; chemin = `Dossiers / ${R.nomDe(d)} / Devis`
      corps = (
        <>
          {enTete(`Le devis ${de(R.nomDe(d))}`, `Version ${d.version + 1}. Ajoutez, retirez ou changez les écrans : le prix suit vos tarifs.`)}
          <Editeur key={d.id} d={d} demande={demande} tarifs={tarifs} outils={outils} envoyer={(br, total, mot) => {
            const texte = `Devis version ${d.version + 1} : ${F(total)}. ${mot}`
            agir(async () => {
              await api.changer(d, { statut: 'envoye', version: d.version + 1, total, lignes: br.lignes, terrain: br.terrain, tests: br.tests, envoye_le: new Date().toISOString() })
              await api.ecrireEchange(d, texte)
              aller(`dossier/${d.id}`)
            }, 'Devis envoyé.').then((ok) => ok && setFenetre({ genre: 'prevenir', d, fait: 'Devis envoyé', texte: `Bonjour ${R.prenomDe(d)}, votre devis est prêt : ${F(total)}. Vous pouvez l’accepter dans votre espace :` }))
          }} />
        </>
      )
    } else {
      retour = ['Dossiers', 'dossiers']; chemin = `Dossiers / ${R.nomDe(d)}`
      corps = (
        <>
          {enTete(`${d.quoi || d.prestation} · ${R.nomDe(d)}`, [d.total ? F(d.total) : 'Pas encore de prix', R.delaiRestant(d)].filter(Boolean).join(' · '), <Puce d={d} />)}
          <Dossier key={d.id} d={d} demande={demande} echanges={echanges.filter((e) => e.dossier_id === d.id)} tarifs={tarifs} outils={outils} aller={aller} prevenir={prevenir}
            garderPoints={(x, points) => { if (JSON.stringify(points) !== JSON.stringify(x.points)) agir(() => api.changer(x, { points })) }} />
        </>
      )
    }
  } else if (page === 'etudes') {
    const f = filtres.etudes, vis = etudes.filter((e) => e.visible).length
    const lignes = etudes.filter((e) => f === 'tous' || (f === 'ligne') === e.visible)
    corps = (
      <>
        {enTete('Études de cas', 'Ce qui s’affiche sur la page Travaux de votre site.', <button type="button" className="ad-b ad-plein" onClick={() => etude('', '')}>Ajouter une étude</button>)}
        <div className="ad-outils"><Filtre nom="Filtrer les études" options={[['tous', 'Toutes', etudes.length], ['ligne', 'En ligne', vis], ['masquee', 'Masquées', etudes.length - vis]]} choix={f} changer={filtrer('etudes')} /></div>
        {lignes.length ? (
          <div className="ad-cadre"><table className="ad-table">
            <thead><tr><th>Titre</th><th>La solution</th><th>Sur le site</th><th className="d"><span className="ad-vh">Action</span></th></tr></thead>
            <tbody>{lignes.map((e) => (
              <tr key={e.id}><td><b>{e.titre}</b></td><td className="ad-gris">{e.solution || e.probleme || '—'}</td><td>{e.visible ? <span className="ad-puce ad-p-livre">En ligne</span> : <span className="ad-puce ad-p-off">Masquée</span>}</td>
                <td className="d"><button type="button" className="ad-b ad-petitb" onClick={() => agir(() => api.basculerEtude(e), e.visible ? 'Étude masquée.' : 'Étude remise en ligne.')}>{e.visible ? 'Masquer' : 'Remettre en ligne'}</button></td></tr>))}
            </tbody>
          </table></div>
        ) : <div className="ad-cadre"><p className="ad-vide">Aucune étude ici. Ouvrez un projet livré, puis « Publier en étude de cas ».</p></div>}
      </>
    )
  } else if (page === 'reglages') {
    corps = <>{enTete('Tarifs', 'En FCFA. Ils servent aux prochains devis.')}<Reglages tarifs={tarifs} outils={outils} prevenir={prevenir} enregistrer={(t) => agir(() => api.ecrireTarifs(t), 'Tarifs enregistrés.')} /></>
  }
  if (!corps) { chemin = 'Introuvable'; corps = <>{enTete('Page introuvable', 'Cette adresse ne mène nulle part.')}<button type="button" className="ad-b ad-plein" onClick={() => aller('')}>Revenir au tableau de bord</button></> }

  const compte = (k) => (k === '' ? moi.length : 0)
  return (
    <div className="ad ad-page">
      <aside>
        <div className="ad-sb">
          <button type="button" className="ad-marque" onClick={() => aller('')}><img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" /><span>AIRA</span><small>Studio</small></button>
          <button type="button" className="ad-cherche" onClick={() => setFenetre({ genre: 'palette' })}><Ic n="cherche" />Rechercher<kbd>Ctrl K</kbd></button>
          <NavLiquide groupes={GROUPES} choix={section} aller={aller} compte={compte} />
          <a className="ad-voir" href={import.meta.env.BASE_URL} target="_blank" rel="noreferrer"><Ic n="site" />Voir le site</a>
          <div className="ad-moi"><span className="ad-av">A</span><span><b>Administrateur</b><small>AIRA Studio</small></span><button type="button" onClick={sortir} aria-label="Se déconnecter" title="Se déconnecter"><Ic n="sortir" /></button></div>
        </div>
      </aside>
      <main>
        <div className="ad-barre"><span>Administration / <b>{chemin}</b></span><span>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
        <div className="ad-contenu ad-entre" key={pathname}>
          {retour && <button type="button" className="ad-retour" onClick={() => aller(retour[1])}>← {retour[0]}</button>}
          {panne && <p role="alert" className="ad-erreur">La base ne répond pas : ce qui est affiché peut être ancien.</p>}
          {corps}
        </div>
      </main>
      {fenetre?.genre === 'palette' && <Palette dossiers={dossiers} aller={aller} fermer={fermer} />}
      {fenetre?.genre === 'prevenir' && <Prevenir cfg={fenetre} fermer={fermer} />}
      {fenetre?.genre === 'recu' && <Recu p={fenetre.p} fermer={fermer} />}
      {fenetre && !fenetre.genre && <Fenetre key={fenetre.titre + fenetre.kicker} cfg={fenetre} fermer={fermer} />}
      {avis && <div role="status" className={`ad-toast ${avis.erreur ? 'non' : ''}`}>{avis.texte}<button type="button" aria-label="Fermer" onClick={() => setAvis(null)}>×</button></div>}
    </div>
  )
}
