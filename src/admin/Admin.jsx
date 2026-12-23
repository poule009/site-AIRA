// Espace administration d'AIRA, d'après les maquettes « back-office ».
// Adresses : /admin, /admin/demandes, /admin/dossier/:id, /admin/dossier/:id/devis, /admin/client/:email…
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { lire } from '../stockage.js'
import { deconnecter, demanderCode, verifierCode } from '../devis/compte.js'
import * as api from './api.js'
import * as R from './regles.js'
import './admin.css'

const NAV = [['Pilotage', [['', 'Tableau de bord'], ['statistiques', 'Statistiques']]], ['Travail', [['demandes', 'Demandes'], ['devis', 'Devis'], ['projets', 'Projets'], ['audits', 'Audits UX express'], ['clients', 'Clients']]], ['Site', [['contenu', 'Contenu du site']]], ['', [['reglages', 'Réglages']]]]
const Etat = ({ ton, children }) => <span className={`ad-etat ad-${ton}`}>{children}</span>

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
      <form className="ad-carte" onSubmit={envoyer}>
        <h1>Administration AIRA.</h1>
        <p className="ad-gris">{parti ? `Un code vient de partir à ${mail}.` : 'Connectez-vous avec l’adresse de l’agence.'}</p>
        {parti
          ? <label>Code reçu par e-mail<input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} autoFocus /></label>
          : <label>Adresse e-mail<input type="email" autoComplete="email" value={mail} onChange={(e) => setMail(e.target.value)} /></label>}
        {erreur && <p role="alert" className="ad-erreur">{erreur}</p>}
        <button className="ad-b ad-rose" disabled={attente}>{parti ? 'Entrer' : 'Recevoir un code'}</button>
      </form>
    </div>
  )
}

function Fenetre({ cfg, fermer }) {
  const [valeurs, setValeurs] = useState(() => cfg.champs.map((c) => String(c[1])))
  const [erreur, setErreur] = useState('')
  const [attente, setAttente] = useState(false)
  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [fermer])
  const confirmer = async () => {
    if (valeurs.some((v) => !v.trim())) return setErreur('Remplissez tous les champs avant de continuer.')
    setAttente(true)
    await cfg.fait(valeurs.map((v) => v.trim()))
  }
  return (
    <div className="ad-voile">
      <section role="dialog" aria-modal="true" aria-label={cfg.titre} className="ad-fenetre">
        <p className="ad-petit">{cfg.kicker}</p>
        <h2>{cfg.titre}</h2>
        <p className="ad-gris">{cfg.texte}</p>
        {cfg.champs.map(([label, , lignes], k) => (
          <label key={label}>{label}
            <textarea rows={lignes} value={valeurs[k]} autoFocus={k === 0} onChange={(e) => { const v = [...valeurs]; v[k] = e.target.value; setValeurs(v); setErreur('') }} />
          </label>
        ))}
        {erreur && <p role="alert" className="ad-erreur">{erreur}</p>}
        <div className="ad-rang">
          <button type="button" className="ad-b ad-rose" disabled={attente} onClick={confirmer}>{cfg.ok}</button>
          <button type="button" className="ad-b ad-contour" onClick={fermer}>Annuler</button>
        </div>
      </section>
    </div>
  )
}

function Liste({ titre, lignes, ouvrir }) {
  return (
    <section className="ad-carte ad-liste">
      {titre && <h2>{titre}</h2>}
      {lignes.map((l) => (
        <button type="button" key={l.cle} onClick={() => ouvrir(l)}>
          <span className="ad-l1"><strong>{l.nom}</strong><span>{l.quoi}</span></span>
          <span className="ad-l2">{l.info}</span>
          <span className="ad-l3"><Etat ton={l.ton}>{l.etat}</Etat></span>
          <span aria-hidden="true">→</span>
        </button>
      ))}
      {!lignes.length && <p className="ad-vide">Rien ici pour le moment.</p>}
    </section>
  )
}

const ligne = (d) => {
  const s = R.S[d.statut]
  let info = d.total ? `${R.fmt(d.total)} FCFA` : d.fourchette ? `${d.fourchette} FCFA` : s[0] === 'audits' ? 'Audit' : ''
  if (d.statut === 'nouveau') info += `${info ? ' · ' : ''}${R.delaiRestant(d)}`
  return { cle: d.id, id: d.id, nom: R.nomDe(d), quoi: d.quoi || d.prestation, info, etat: s[1], ton: s[2] }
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
        {!url ? <button type="button" className="ad-b ad-contour" onClick={() => ouvrir(p)}>{p.genre === 'vocal' ? 'Écouter' : 'Ouvrir'}</button>
          : p.genre === 'vocal' ? <audio controls autoPlay src={url} />
            : <a href={url} download={p.nom}>Télécharger</a>}
      </div>
    )
  })
}

function demandeEnClair(d, j) {
  const paires = d.statut.startsWith('a_')
    ? [['Adresse à auditer', j.lien], ['Ce que l’utilisateur veut faire', j.tache === 'autre' ? j.autre : j.tache || j.autre], ['Appareil', j.appareil], ['Précisions', j.detail], ['Captures jointes', j.nombreCaptures || '']]
    : [['Projet', j.prestation || d.quoi], ['Taille estimée', j.volume && `${j.volume} écrans`], ['Complexité', j.complexite], ['À créer', j.existant], ['Délai souhaité', j.delai], ['Fourchette vue', j.fourchette && `${j.fourchette} FCFA`], ['Besoin', j.besoin], ['Lien', j.lien]]
  return paires.filter(([, v]) => v)
}

function Dossier({ d, demande, echanges, tarifs, outils, aller, prevenir, garderPoints }) {
  const s = R.S[d.statut], audit = s[0] === 'audits', f = R.actionsDe(d, tarifs, outils)
  const [points, setPoints] = useState(d.points)
  useEffect(() => { setPoints(d.points) }, [d.id, d.points])
  const vue = d.statut === 'a_cours' ? R.actionsDe({ ...d, points }, tarifs, outils) : f
  const paires = demande ? demandeEnClair(d, demande.donnees) : []
  const pieces = demande?.donnees?.pieces || []
  const repondre = (c, k) => outils.modale({
    kicker: `${R.nomDe(d)} · ${c.screen}`, titre: 'Répondre au commentaire', texte: c.text, ok: 'Envoyer et marquer traité', champs: [['Votre réponse', '', 3]],
    fait: (v) => outils.faire({ commentaires: d.commentaires.map((q, n) => (n === k ? { ...q, done: true } : q)) }, `Sur « ${c.screen} » : ${v[0]}`, 'message', 'Commentaire traité.'),
  })
  return (
    <>
      {!['declinee', 'classe', 'a_refuse'].includes(d.statut) && (
        <div className="ad-frise">
          {(audit ? R.FRISE_AUDIT : R.FRISE_PROJET).map((nom, k) => (
            <div key={nom} className={k < s[4] ? 'fait' : k === s[4] ? 'ici' : 'apres'}><strong>{nom}</strong><br /><span>{k < s[4] ? 'fait' : k === s[4] ? 'en cours' : 'à venir'}</span></div>
          ))}
        </div>
      )}
      <div className="ad-deux">
        <div className="ad-gauche">
          {d.statut === 'retours' && (
            <section className="ad-carte">
              <h2>Commentaires sur les maquettes</h2>
              {d.commentaires.map((c, k) => (
                <div className="ad-paire" key={k}>
                  <div><strong>{c.screen}</strong><br /><span className="ad-gris">{c.text}</span></div>
                  {c.done ? <Etat ton="green">traité</Etat> : <button type="button" className="ad-b ad-contour" onClick={() => repondre(c, k)}>Répondre</button>}
                </div>
              ))}
            </section>
          )}
          {d.statut === 'a_cours' && (
            <section className="ad-carte">
              <h2>Ce que vous avez trouvé</h2>
              {points.map((q, k) => (
                <label key={k}>Point {k + 1}
                  <input value={q} placeholder="Écrivez le problème vu" onChange={(e) => setPoints(points.map((p, n) => (n === k ? e.target.value : p)))} onBlur={() => garderPoints(d, points)} />
                </label>
              ))}
            </section>
          )}
          {!audit && d.version > 0 && (
            <section className="ad-carte">
              <h2>Devis · version {d.version}</h2>
              <p className="ad-gris">{d.lignes.filter((l) => l.prix === undefined).length} écrans · {R.fmt(d.total)} FCFA</p>
              {d.lignes.map((l, k) => <div className="ad-paire" key={k}><span>{l.n}</span><strong>{l.prix === undefined ? R.NOMS_NIVEAUX[l.lv] : `${R.fmt(l.prix)} FCFA`}</strong></div>)}
              {d.terrain && <div className="ad-paire"><span>Recherche terrain (1 jour)</span><strong>inclus</strong></div>}
              {d.tests && <div className="ad-paire"><span>Test avec 5 utilisateurs</span><strong>inclus</strong></div>}
            </section>
          )}
          {(paires.length > 0 || pieces.length > 0) && (
            <section className="ad-carte">
              <h2>Ce que le client a demandé</h2>
              {paires.map(([k, v]) => <div className="ad-paire" key={k}><span className="ad-gris">{k}</span><strong>{v}</strong></div>)}
              <Pieces pieces={pieces} prevenir={prevenir} />
            </section>
          )}
          <section className="ad-carte">
            <h2>Échanges et historique</h2>
            {echanges.map((e) => (
              <div key={e.id} className={`ad-mot ${e.auteur === 'aira' ? 'aira' : ''}`}>
                <span>{e.auteur === 'aira' ? 'AIRA' : 'Le client'} · {R.quand(e.cree)}</span>
                {e.auteur === 'client' && e.genre === 'message' ? `« ${e.texte} »` : e.texte}
              </div>
            ))}
            {!echanges.length && <p className="ad-gris">Aucun échange pour le moment.</p>}
          </section>
        </div>
        <div className="ad-droite">
          <section className="ad-action">
            <h2>{vue.titre}</h2>
            <p>{vue.texte}</p>
            {vue.gros && <><p className="ad-gros">{vue.gros}</p><p>{vue.note}</p></>}
            {d.statut === 'maquettes' && d.question && <p>« {d.question[0]} »</p>}
            {vue.actions.map((a) => <button type="button" key={a.label} className={`ad-${a.genre}`} disabled={a.off} onClick={a.run}>{a.label}</button>)}
          </section>
          <section className="ad-carte">
            <h2>Le client</h2>
            <p><strong>{R.nomDe(d)}</strong></p>
            <p className="ad-gris"><a href={`mailto:${d.email}`}>{d.email}</a></p>
            {d.telephone && <p className="ad-gris">WhatsApp <a href={`https://wa.me/${numeroWa(d.telephone)}`} target="_blank" rel="noreferrer">{d.telephone}</a></p>}
            <button type="button" className="ad-b ad-contour" onClick={() => aller(`client/${encodeURIComponent(d.email)}`)}>Voir sa fiche</button>
          </section>
        </div>
      </div>
    </>
  )
}
const numeroWa = (t) => { const n = t.replace(/\D/g, ''); return n.length === 9 ? `221${n}` : n }

function Editeur({ d, demande, tarifs, outils, envoyer }) {
  const [br, setBr] = useState(() => R.lignesDeDepart(d, demande))
  const total = R.totalDevis(br, tarifs), [bas, haut] = R.bornes(d.fourchette)
  const ecrans = br.lignes.filter((l) => l.prix === undefined).length
  const changerLigne = (i, patch) => setBr({ ...br, lignes: br.lignes.map((l, k) => (k === i ? { ...l, ...patch } : l)) })
  const note = !haut ? null : total > haut ? ['red', 'Au-dessus de la fourchette : expliquez pourquoi au client.'] : total < bas ? ['beige', 'En dessous de la fourchette annoncée.'] : ['green', 'Dans la fourchette annoncée au client.']
  const valider = () => outils.modale({
    kicker: R.nomDe(d), titre: 'Envoyer ce devis ?', ok: 'Oui, envoyer',
    texte: `${R.fmt(total)} FCFA pour ${ecrans} écrans. Le client le voit dans Mon espace ; le prix devient fixe.`,
    champs: [['Mot au client', haut && total > haut ? '' : 'Bonjour, voici votre devis détaillé.', 3]],
    fait: (v) => envoyer(br, total, v[0]),
  })
  const bascule = (actif, label, clic) => <button type="button" key={label} className={`ad-pastille ${actif ? 'on' : ''}`} onClick={clic}>{actif ? '✓ ' : '+ '}{label}</button>
  return (
    <div className="ad-deux">
      <section className="ad-carte ad-editeur">
        {br.lignes.map((l, i) => (
          <div className="ad-ecran" key={i}>
            <input value={l.n} aria-label="Nom de l’écran" onChange={(e) => changerLigne(i, { n: e.target.value })} />
            {l.prix === undefined && R.NOMS_NIVEAUX.map((n, k) => <button type="button" key={n} className={`ad-pastille ${l.lv === k ? 'on' : ''}`} onClick={() => changerLigne(i, { lv: k })}>{n}</button>)}
            <strong>{R.fmt(R.prixLigne(l, tarifs))}</strong>
            <button type="button" className="ad-x" aria-label="Retirer cette ligne" onClick={() => setBr({ ...br, lignes: br.lignes.filter((_, k) => k !== i) })}>×</button>
          </div>
        ))}
        <button type="button" className="ad-ajout" onClick={() => setBr({ ...br, lignes: [...br.lignes, { n: 'Nouvel écran', lv: 0 }] })}>+ Ajouter un écran</button>
        <div className="ad-rang">
          {bascule(br.terrain, 'Recherche terrain (1 jour)', () => setBr({ ...br, terrain: !br.terrain }))}
          {bascule(br.tests, 'Test avec 5 utilisateurs', () => setBr({ ...br, tests: !br.tests }))}
          {R.A_CREER.map(([, n, prix]) => {
            const la = br.lignes.some((l) => l.n === n && l.prix !== undefined)
            return bascule(la, n, () => setBr({ ...br, lignes: la ? br.lignes.filter((l) => !(l.n === n && l.prix !== undefined)) : [...br.lignes, { n, prix }] }))
          })}
        </div>
      </section>
      <section className="ad-carte ad-total">
        <p className="ad-gris">Total · {ecrans} écrans</p>
        <p className="ad-somme">{R.fmt(total)} FCFA</p>
        {d.fourchette && <p className="ad-gris">Fourchette annoncée : {d.fourchette} FCFA</p>}
        {note && <p className={`ad-avis ad-${note[0]}`}>{note[1]}</p>}
        <button type="button" className="ad-b ad-rose" disabled={!br.lignes.length || !total} onClick={valider}>Valider et envoyer</button>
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
    <section className="ad-carte">
      <div className="ad-grille">
        {R.TARIFS.map(([k, label]) => <label key={k}>{label}<input inputMode="numeric" value={br[k]} onChange={(e) => setBr({ ...br, [k]: e.target.value.replace(/\D/g, '') })} /></label>)}
      </div>
      <button type="button" className="ad-b ad-rose" onClick={valider}>Enregistrer les tarifs</button>
    </section>
  )
}

function Note({ initiale, enregistrer }) {
  const [note, setNote] = useState(initiale)
  return (
    <section className="ad-carte ad-note">
      <label>Note interne (visible par AIRA seulement)<textarea rows="3" value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <button type="button" className="ad-b ad-nuit" onClick={() => enregistrer(note)}>Enregistrer la note</button>
    </section>
  )
}

export default function Admin() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [acces, setAcces] = useState(() => (lire('session', false) ? 'verif' : 'entree'))
  const [donnees, setDonnees] = useState(null)
  const [panne, setPanne] = useState(false)
  const [fenetre, setFenetre] = useState(null)
  const [avis, setAvis] = useState(null)
  const [filtre, setFiltre] = useState('tous')

  const [, , page = '', cle = '', sous = ''] = pathname.split('/')
  const aller = useCallback((chemin) => navigate(`/admin${chemin ? `/${chemin}` : ''}`), [navigate])
  const prevenir = useCallback((texte, erreur) => setAvis({ texte, erreur }), [])
  const fermer = useCallback(() => setFenetre(null), [])
  useEffect(() => { setFenetre(null); setFiltre('tous') }, [pathname])
  useEffect(() => { document.title = 'Administration · AIRA' }, [pathname])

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
    return (
      <div className="ad ad-entree"><div className="ad-carte"><h1>Accès réservé.</h1><p className="ad-gris">Cette adresse n’a pas accès à l’administration.</p><button type="button" className="ad-b ad-rose" onClick={sortir}>Changer d’adresse</button></div></div>
    )
  }
  if (!donnees) {
    return <div className="ad ad-entree"><p className="ad-gris">{panne ? 'La base ne répond pas. Vérifiez votre connexion puis rechargez la page.' : 'Chargement…'}</p></div>
  }

  const { dossiers, echanges, etudes, notes } = donnees
  const tarifs = donnees.tarifs
  const dans = (s) => dossiers.filter((d) => R.S[d.statut][0] === s)
  const aMoi = (l) => l.filter((d) => R.S[d.statut][3])
  const d = page === 'dossier' ? dossiers.find((x) => x.id === cle) : null

  const agir = async (travail, confirmation) => {
    try {
      await travail()
      if (confirmation) prevenir(confirmation)
    } catch (e) {
      prevenir(e.message === 'change' ? 'Le client vient d’agir sur ce dossier. Regardez la nouvelle étape.' : 'Rien n’a été enregistré. Vérifiez la connexion puis réessayez.', true)
    }
    await charger()
    setFenetre(null)
  }
  const etude = (titre, solution) => setFenetre({
    kicker: 'Contenu du site', titre: 'Étude de cas', texte: 'Vérifiez que le client est d’accord.', ok: 'Enregistrer',
    champs: [['Titre', titre || '', 1], ['Le problème', '', 2], ['La solution', solution || '', 2]],
    fait: (v) => agir(async () => { await api.ajouterEtude({ titre: v[0], probleme: v[1], solution: v[2] }); aller('contenu') }, 'Étude de cas enregistrée.'),
  })
  const outils = {
    modale: setFenetre,
    editer: () => aller(`dossier/${d.id}/devis`),
    faire: (patch, texte, genre, confirmation) => agir(async () => {
      if (Object.keys(patch).length) await api.changer(d, patch)
      if (texte) await api.ecrireEchange(d, texte, genre)
    }, confirmation),
    etude,
  }

  let section = page, crumb = '', titre = '', sous2 = '', badge = null, retour = null, corps = null
  const ouvrir = (l) => aller(`dossier/${l.id}`)

  if (page === '') {
    const mien = aMoi(dossiers), q = dans('devis').filter((x) => ['envoye', 'modif'].includes(x.statut))
    crumb = 'PILOTAGE'; titre = 'Tableau de bord.'; sous2 = mien.length ? `${mien.length} dossier${mien.length > 1 ? 's attendent' : ' attend'} une action de votre part.` : 'Tout est à jour.'
    const stats = [
      ['Demandes à traiter', aMoi(dans('demandes')).length, 'réponse sous 24 h', 'demandes'],
      ['Devis en attente', q.length, `${R.fmt(q.reduce((s, x) => s + x.total, 0))} FCFA`, 'devis'],
      ['À encaisser', R.fmt(dossiers.reduce((s, x) => s + R.aEncaisser(x), 0)), 'FCFA', 'devis'],
      ['Projets en cours', dans('projets').filter((x) => x.statut !== 'livre').length, '3 places au maximum', 'projets'],
    ]
    corps = (
      <>
        <div className="ad-stats">{stats.map(([label, v, note, vers]) => <button type="button" key={label} onClick={() => aller(vers)}><span>{label}</span><span className="ad-valeur">{v}</span><span className="ad-petit">{note}</span></button>)}</div>
        <Liste titre="À traiter maintenant" lignes={mien.map(ligne)} ouvrir={ouvrir} />
      </>
    )
  } else if (page === 'statistiques') {
    crumb = 'PILOTAGE'; titre = 'Statistiques.'; sous2 = 'Calculées à partir des dossiers.'
    corps = (
      <section className="ad-carte">
        <h2>Où en sont les dossiers</h2>
        {[['demandes', 'Demandes'], ['devis', 'Devis'], ['projets', 'Projets'], ['audits', 'Audits']].map(([k, label]) => (
          <div className="ad-barre" key={k}><span>{label}</span><span><span style={{ width: `${dossiers.length ? Math.round((dans(k).length / dossiers.length) * 100) : 0}%` }} /></span><strong>{dans(k).length}</strong></div>
        ))}
      </section>
    )
  } else if (['demandes', 'devis', 'projets', 'audits'].includes(page)) {
    crumb = 'TRAVAIL'; [titre, sous2] = R.SECTIONS[page]
    const tous = dans(page)
    const filtres = [['tous', 'Tous']].concat(Object.keys(R.S).filter((k) => R.S[k][0] === page).map((k) => [k, R.S[k][1]]))
    corps = (
      <>
        <div className="ad-filtres">{filtres.map(([k, label]) => <button type="button" key={k} className={`ad-pastille ${filtre === k ? 'on' : ''}`} onClick={() => setFiltre(k)}>{label} · {k === 'tous' ? tous.length : tous.filter((x) => x.statut === k).length}</button>)}</div>
        <Liste lignes={tous.filter((x) => filtre === 'tous' || x.statut === filtre).map(ligne)} ouvrir={ouvrir} />
      </>
    )
  } else if (page === 'clients') {
    crumb = 'TRAVAIL'; [titre, sous2] = R.SECTIONS.clients
    const vus = new Map()
    for (const x of dossiers) if (!vus.has(x.email)) vus.set(x.email, x)
    corps = <Liste lignes={[...vus.values()].map((x) => ({ ...ligne(x), cle: x.email, email: x.email, quoi: [x.email, x.telephone].filter(Boolean).join(' · '), info: x.quoi }))} ouvrir={(l) => aller(`client/${encodeURIComponent(l.email)}`)} />
  } else if (page === 'client') {
    section = 'clients'
    const email = decodeURIComponent(cle), siens = dossiers.filter((x) => x.email === email)
    if (siens.length) {
      retour = ['Revenir aux clients', 'clients']; crumb = 'CLIENT'; titre = R.nomDe(siens[0]); sous2 = [email, siens[0].telephone].filter(Boolean).join(' · ')
      corps = (
        <>
          <Liste titre="Ses dossiers" lignes={siens.map(ligne)} ouvrir={ouvrir} />
          <Note key={email} initiale={notes.find((n) => n.email === email)?.note || ''} enregistrer={(note) => agir(() => api.ecrireNote(email, note), 'Note enregistrée.')} />
        </>
      )
    }
  } else if (d) {
    const s = R.S[d.statut], nom = R.SECTIONS[s[0]][0].replace('.', '')
    section = s[0]
    const demande = parDemande.get(d.demande_id)
    if (sous === 'devis') {
      retour = ['Revenir au dossier', `dossier/${d.id}`]; crumb = `DEVIS / VERSION ${d.version + 1}`; titre = R.nomDe(d)
      sous2 = 'Ajoutez, retirez ou changez les écrans. Le prix suit la grille des Réglages.'
      corps = <Editeur key={d.id} d={d} demande={demande} tarifs={tarifs} outils={outils} envoyer={(br, total, mot) => agir(async () => {
        await api.changer(d, { statut: 'envoye', version: d.version + 1, total, lignes: br.lignes, terrain: br.terrain, tests: br.tests, envoye_le: new Date().toISOString() })
        await api.ecrireEchange(d, `Devis version ${d.version + 1} : ${R.fmt(total)} FCFA. ${mot}`)
        aller(`dossier/${d.id}`)
      }, 'Devis envoyé.')} />
    } else {
      retour = [`Revenir à ${nom}`, s[0]]; crumb = `${nom.toUpperCase()} / ${s[1].toUpperCase()}`; titre = R.nomDe(d); sous2 = d.quoi || d.prestation
      badge = d.statut === 'nouveau' ? <Etat ton="red">{R.delaiRestant(d) === 'en retard' ? 'Réponse en retard' : `${R.delaiRestant(d)} pour répondre`}</Etat> : <Etat ton={s[2]}>{s[1]}</Etat>
      corps = <Dossier key={d.id} d={d} demande={demande} echanges={echanges.filter((e) => e.dossier_id === d.id)} tarifs={tarifs} outils={outils} aller={aller} prevenir={prevenir}
        garderPoints={(x, points) => { if (JSON.stringify(points) !== JSON.stringify(x.points)) agir(() => api.changer(x, { points })) }} />
    }
  } else if (page === 'contenu') {
    crumb = 'SITE'; [titre, sous2] = R.SECTIONS.contenu
    const lignes = etudes.map((e) => ({ cle: e.id, e, nom: e.titre, quoi: e.solution || e.probleme, info: 'Étude de cas', etat: e.visible ? 'Publiée' : 'Masquée', ton: e.visible ? 'green' : 'beige' }))
    corps = (
      <>
        <button type="button" className="ad-b ad-rose ad-haut" onClick={() => etude('', '')}>Ajouter une étude de cas</button>
        <Liste lignes={lignes} ouvrir={({ e }) => setFenetre({ kicker: e.titre, titre: e.visible ? 'Masquer cette étude ?' : 'La publier de nouveau ?', texte: '', ok: e.visible ? 'Masquer' : 'Publier', champs: [], fait: () => agir(() => api.basculerEtude(e), 'Enregistré.') })} />
      </>
    )
  } else if (page === 'reglages') {
    crumb = 'RÉGLAGES'; titre = 'Tarifs.'; sous2 = 'En FCFA. Ils servent aux prochains devis.'
    corps = <Reglages tarifs={tarifs} outils={outils} prevenir={prevenir} enregistrer={(t) => agir(() => api.ecrireTarifs(t), 'Tarifs enregistrés.')} />
  }
  if (!corps) { crumb = 'ADMINISTRATION'; titre = 'Page introuvable.'; retour = ['Revenir au tableau de bord', ''] }

  return (
    <div className="ad ad-page">
      <aside>
        <button type="button" className="ad-logo" onClick={() => aller('')}><img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />AIRA</button>
        <p className="ad-titre-espace">ESPACE ADMINISTRATION</p>
        <nav>
          {NAV.map(([groupe, liens]) => (
            <div key={groupe || 'fin'}>
              {groupe && <p>{groupe}</p>}
              {liens.map(([k, label]) => {
                const n = ['demandes', 'devis', 'projets', 'audits'].includes(k) ? aMoi(dans(k)).length : 0
                return <button type="button" key={label} className={k === section ? 'on' : ''} aria-current={k === section ? 'page' : undefined} onClick={() => aller(k)}>{label}{n > 0 && <span>{n}</span>}</button>
              })}
            </div>
          ))}
          <div><button type="button" onClick={sortir}>Se déconnecter</button></div>
        </nav>
      </aside>
      <main>
        {retour && <button type="button" className="ad-b ad-contour ad-retour" onClick={() => aller(retour[1])}>← {retour[0]}</button>}
        <header>
          <div><p className="ad-crumb">{crumb}</p><h1>{titre}</h1><p className="ad-gris">{sous2}</p></div>
          {badge}
        </header>
        {panne && <p role="alert" className="ad-erreur">La base ne répond pas : ce qui est affiché peut être ancien.</p>}
        {corps}
      </main>
      {fenetre && <Fenetre key={fenetre.titre + fenetre.kicker} cfg={fenetre} fermer={fermer} />}
      {avis && <div role="status" className={`ad-toast ${avis.erreur ? 'non' : ''}`}>{avis.texte}<button type="button" aria-label="Fermer" onClick={() => setAvis(null)}>×</button></div>}
    </div>
  )
}
