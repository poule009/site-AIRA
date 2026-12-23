// Mon espace branché sur les vraies données. Même dessin que les maquettes « refonte de Mon espace »
// (ordinateur) et « version mobile » (téléphone) : seules les informations viennent de la base.
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Icone from '../components/Icone.jsx'
import MenuBlanc from '../bureau/MenuBlanc.jsx'
import { mesure } from '../bureau/mesure.js'
import { deconnecter } from '../devis/compte.js'
import { messageDePaiement, payer } from '../devis/paiement.js'
import { agirSurDossier, lireMonEspace } from './client.js'
import * as E from './etapes.js'
import './monespace.css'
import './mobile.css'
import './client.css'

const ONGLETS = [['', 'Vue d’ensemble', 'Projet', 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'], ['echanges', 'Échanges', 'Échanges', 'M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z'], ['paiements', 'Paiements', 'Paiements', 'M3 7h18v12H3zM3 11h18M7 15h3'], ['documents', 'Documents', 'Documents', 'M7 3h8l4 4v14H7zM14 3v5h5'], ['journal', 'Journal', '', '']]
const URGENT = ['envoye', 'a_devis', 'acompte', 'a_acompte', 'chez', 'solde', 'a_solde', 'question']
const nomDemande = (d) => (E.estAudit(d) ? 'Audit UX express' : d.prestation || 'Ma demande')
const sousTitre = (d) => (d.quoi && d.quoi !== nomDemande(d) ? d.quoi : `Demande du ${E.jour(d.cree || d.date_demande)}`)

const Pastille = ({ d }) => { const e = E.etape(d); return <span className="me-pastille" style={{ background: e.couleurs[0], color: e.couleurs[1] }}>{e.pastille}</span> }

const ONDE = 'M0 14 Q6.25 2 12.5 14 T25 14 T37.5 14 T50 14 T62.5 14 T75 14 T87.5 14 T100 14'
function Frise({ d }) {
  const pos = E.position(d)
  if (pos < 0) return null
  const noms = E.estAudit(d) ? E.NOMS_AUDIT : E.NOMS
  const plein = Math.min(100, (pos / (noms.length - 1)) * 100), id = `mc-onde-${d.id}`
  return (
    <div className="mc-frise">
      <svg className="mc-onde" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
        <defs><clipPath id={id}><rect x="0" y="0" width={plein} height="28" /></clipPath></defs>
        <path d={ONDE} className="fond" /><path d={ONDE} className="plein" clipPath={`url(#${id})`} />
      </svg>
      <ol>
        {noms.map((nom, k) => (
          <li key={nom} className={k < pos ? 'fait' : k === pos ? 'ici' : ''} aria-current={k === pos ? 'step' : undefined}>
            <span className="mc-rond">{k < pos && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}</span>
            <span>{nom}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Fenetre({ cfg, fermer }) {
  const [valeurs, setValeurs] = useState(() => cfg.champs.map(() => ''))
  const [erreur, setErreur] = useState('')
  const [attente, setAttente] = useState(false)
  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  }, [fermer])
  const confirmer = async () => {
    if (cfg.champs.some(([, facultatif], k) => !facultatif && !valeurs[k].trim())) return setErreur('Remplissez le champ avant de continuer.')
    setAttente(true)
    await cfg.fait(valeurs.map((v) => v.trim()))
  }
  return (
    <div className="mc-voile">
      <section role="dialog" aria-modal="true" aria-label={cfg.titre} className="mc-fenetre">
        <h2>{cfg.titre}</h2>
        <p>{cfg.texte}</p>
        {cfg.champs.map(([label], k) => (
          <label key={label}>{label}
            <textarea rows={3} value={valeurs[k]} autoFocus={k === 0} onChange={(e) => { const v = [...valeurs]; v[k] = e.target.value; setValeurs(v); setErreur('') }} />
          </label>
        ))}
        {erreur && <p role="alert" className="mc-erreur">{erreur}</p>}
        <button type="button" className="mc-b mc-rose" disabled={attente} onClick={confirmer}>{cfg.ok}</button>
        <button type="button" className="mc-b mc-contour" onClick={fermer}>Annuler</button>
      </section>
    </div>
  )
}

export default function Client({ bureau }) {
  const navigate = useNavigate()
  const { page = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const [donnees, setDonnees] = useState(null)
  const [panne, setPanne] = useState(false)
  const [fenetre, setFenetre] = useState(null)
  const [toast, setToast] = useState(messageDePaiement)
  const [brouillon, setBrouillon] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [haut, setHaut] = useState(110)
  const defile = useRef(null)

  const charger = useCallback(async () => {
    try {
      setDonnees(await lireMonEspace())
      setPanne(false)
    } catch (e) {
      if (e.message === 'session') navigate('/connexion', { replace: true })
      else setPanne(true)
    }
  }, [navigate])
  // Les réponses d'AIRA arrivent sans recharger la page.
  useEffect(() => {
    charger()
    const t = setInterval(charger, 30000)
    window.addEventListener('focus', charger)
    return () => { clearInterval(t); window.removeEventListener('focus', charger) }
  }, [charger])
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 4000); return () => clearTimeout(t) }, [toast])
  useEffect(() => { setFenetre(null); window.scrollTo({ top: 0, behavior: 'instant' }); if (defile.current) defile.current.scrollTop = 0 }, [page])
  useEffect(() => {
    const m = () => setHaut(Math.round(86 * mesure().echelle))
    m(); window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const fermer = useCallback(() => setFenetre(null), [])
  const dossiers = donnees?.dossiers || []
  const d = dossiers.find((x) => x.id === params.get('d')) || dossiers.find((x) => URGENT.includes(x.statut)) || dossiers[0]
  const suite = params.get('d') ? `?d=${params.get('d')}` : ''
  const lien = (p, id) => `/mon-espace${p ? `/${p}` : ''}${id ? `?d=${id}` : suite}`
  const echanges = d ? donnees.echanges.filter((x) => x.dossier_id === d.id) : []
  const prenom = (d?.prenom || '').split(' ')[0]

  // Une réponse change l'ordre d'urgence : on reste sur le dossier où le client vient d'agir.
  const rester = () => { if (params.get('d') !== d.id) setParams({ d: d.id }, { replace: true }) }
  const agir = async (action, texte, ecran, confirmation) => {
    rester()
    try {
      await agirSurDossier(d.id, action, texte, ecran)
      if (confirmation) setToast(confirmation)
    } catch (e) {
      setToast('Rien n’a été envoyé. Le dossier a peut-être changé : réessayez.')
    }
    await charger()
    setFenetre(null)
  }
  const regler = () => payer(setToast, d.id)
  const sortir = () => { deconnecter(); window.location.assign(import.meta.env.BASE_URL) }
  const envoyerMessage = async (e) => {
    e.preventDefault()
    const mot = brouillon.trim()
    if (!mot) return
    setEnvoi(true)
    rester()
    try {
      await agirSurDossier(d.id, 'message', mot)
      setBrouillon('')
      await charger()
    } catch (x) {
      setToast('Votre message n’est pas parti. Vérifiez la connexion puis réessayez.')
    }
    setEnvoi(false)
  }

  const bouton = (texte, genre, clic) => <button type="button" className={`mc-b mc-${genre}`} onClick={clic}>{texte}</button>
  const ecrire = (texte, genre = 'contour') => <Link className={`mc-b mc-${genre}`} to={lien('echanges')}>{texte}</Link>
  const maquettes = (texte, genre) => d.lien_maquettes && <a className={`mc-b mc-${genre}`} href={d.lien_maquettes} target="_blank" rel="noreferrer">{texte}</a>
  const demanderRetouche = () => setFenetre({
    titre: 'Demander une retouche', texte: 'Dites-nous sur quel écran, et ce que vous voulez changer.', ok: 'Envoyer', champs: [['Écran concerné', true], ['Votre remarque']],
    fait: ([ecran, mot]) => agir('commenter', mot, ecran, 'Remarque envoyée.'),
  })
  const confirmer = (titre, texte, ok, action, confirmation) => setFenetre({ titre, texte, ok, champs: [], fait: () => agir(action, '', '', confirmation) })

  const actions = () => {
    switch (d.statut) {
      case 'envoye': return <>
        {bouton('Accepter le devis', 'rose', () => confirmer('Accepter ce devis ?', `${E.fmt(d.total)} FCFA. L’acompte de ${E.fmt(E.acompteDe(d))} FCFA lance le projet.`, 'Oui, j’accepte', 'accepter', 'Devis accepté. Place à l’acompte.'))}
        {bouton('Demander une modification', 'contour', () => setFenetre({ titre: 'Demander une modification', texte: 'Que faut-il changer ?', ok: 'Envoyer', champs: [['Votre demande']], fait: ([m]) => agir('changer', m, '', 'Demande envoyée.') }))}
        {bouton('Refuser le devis', 'lien', () => setFenetre({ titre: 'Refuser ce devis ?', texte: 'La raison nous aide, mais elle reste facultative.', ok: 'Refuser', champs: [['Raison', true]], fait: ([m]) => agir('refuser', m, '', 'Devis refusé.') }))}
      </>
      case 'a_devis': return <>
        {bouton('Accepter', 'rose', () => confirmer('Accepter l’audit ?', `${E.fmt(d.total)} FCFA, dont ${E.fmt(E.acompteDe(d))} FCFA d’acompte.`, 'Oui, j’accepte', 'accepter', 'Merci. Place à l’acompte.'))}
        {bouton('Refuser', 'lien', () => confirmer('Refuser l’audit ?', 'La demande sera clôturée.', 'Refuser', 'refuser', 'Audit refusé.'))}
      </>
      case 'acompte': case 'a_acompte': return bouton(`Payer l’acompte · ${E.fmt(E.acompteDe(d))} FCFA`, 'rose', regler)
      case 'solde': case 'a_solde': return bouton(`Régler le solde · ${E.fmt(E.soldeDe(d))} FCFA`, 'rose', regler)
      case 'chez': return <>
        {maquettes('Voir les maquettes', 'rose')}
        {bouton('Valider les maquettes', d.lien_maquettes ? 'contour' : 'rose', () => confirmer('Valider les maquettes ?', 'Nous passons ensuite à la livraison.', 'Oui, je valide', 'valider', 'Maquettes validées.'))}
        {bouton('Demander une retouche', 'contour', demanderRetouche)}
      </>
      case 'retours': return <>{maquettes('Voir les maquettes', 'contour')}{bouton('Ajouter une remarque', 'contour', demanderRetouche)}</>
      case 'livre': return d.lien_fichiers && <a className="mc-b mc-rose" href={d.lien_fichiers} target="_blank" rel="noreferrer">Ouvrir mes fichiers</a>
      case 'a_envoye': case 'a_question': return <>{d.lien_rapport && <a className="mc-b mc-rose" href={d.lien_rapport} target="_blank" rel="noreferrer">Ouvrir le rapport</a>}{ecrire('Poser une question')}</>
      case 'question': return ecrire('Répondre', 'rose')
      case 'nouveau': case 'a_nouveau': return ecrire('Compléter ma demande')
      case 'refuse': case 'expire': return ecrire('Nous écrire')
      case 'declinee': case 'classe': case 'a_refuse': return <Link className="mc-b mc-contour" to="/devis">Nouvelle demande</Link>
      default: return ecrire('Écrire à l’équipe')
    }
  }

  const sombre = () => {
    if (!d) return null
    if (E.devisVisible(d) && !['refuse', 'classe', 'declinee', 'a_refuse'].includes(d.statut)) {
      return <section className="mc-carte mc-sombre">
        <h3>{E.estAudit(d) ? 'Le prix de votre audit' : 'Votre devis'}</h3>
        <p className="mc-prix">{E.fmt(d.total)} <small>FCFA</small></p>
        <p>Acompte {E.fmt(E.acompteDe(d))} FCFA · Solde {E.fmt(E.soldeDe(d))} FCFA</p>
        {d.statut === 'envoye' && d.envoye_le && <p>Valable jusqu’au {E.jour(new Date(new Date(d.envoye_le).getTime() + 7 * 86400000))}.</p>}
      </section>
    }
    if (d.fourchette && E.position(d) >= 0) {
      return <section className="mc-carte mc-sombre"><h3>Votre fourchette estimative</h3><p className="mc-prix mc-fourchette">{d.fourchette} <small>FCFA</small></p><p>Estimation indicative. Le devis définitif vous est transmis après l’étude de votre demande.</p></section>
    }
    return null
  }

  const detailDevis = d && E.devisVisible(d) && !E.estAudit(d) && d.lignes.length > 0 && (
    <section className="mc-carte mc-imprimer">
      <h3>Détail du devis · version {d.version}</h3>
      {d.lignes.map((l, k) => <div className="mc-paire" key={k}><span>{l.n}</span><strong>{l.prix !== undefined ? `${E.fmt(l.prix)} FCFA` : ['Simple', 'Standard', 'Complexe'][l.lv]}</strong></div>)}
      {d.terrain && <div className="mc-paire"><span>Recherche terrain (1 jour)</span><strong>Inclus</strong></div>}
      {d.tests && <div className="mc-paire"><span>Test avec 5 utilisateurs</span><strong>Inclus</strong></div>}
      <div className="mc-paire mc-fort"><span>Total</span><strong>{E.fmt(d.total)} FCFA</strong></div>
    </section>
  )

  const vueEnsemble = () => {
    const e = E.etape(d)
    return <>
      <section className="mc-carte mc-grand">
        <p className="mc-sur">{nomDemande(d)}</p>
        {!bureau && <Pastille d={d} />}
        <h2>{e.titre}</h2>
        <p className="mc-texte">{e.texte}</p>
        {bureau ? <><div className="mc-actions">{actions()}</div><Frise d={d} /></> : <><Frise d={d} /><div className="mc-actions">{actions()}</div></>}
      </section>
      {d.question && (
        <section className="mc-carte mc-choix">
          <h3>Un point à décider</h3>
          <p>{d.question[0]}</p>
          <div className="mc-actions">{[d.question[1], d.question[2]].map((c) => <button type="button" key={c} className="mc-b mc-contour" onClick={() => agir('choisir', c, '', 'Merci, c’est noté.')}>{c}</button>)}</div>
        </section>
      )}
      {d.statut === 'retours' && (
        <section className="mc-carte">
          <h3>Vos remarques</h3>
          {d.commentaires.map((c, k) => <div className="mc-paire" key={k}><span><strong>{c.screen}</strong><br />{c.text}</span><span className={`mc-puce ${c.done ? 'ok' : ''}`}>{c.done ? 'Traitée' : 'En cours'}</span></div>)}
        </section>
      )}
      <div className="mc-rangee">
        <section className="mc-carte">
          <h3>Qui fait quoi</h3>
          <p className="mc-qui"><strong>À vous : {e.aVous}</strong></p>
          {e.chezNous && <p className="mc-qui">Chez nous : {e.chezNous.charAt(0).toLowerCase() + e.chezNous.slice(1)}</p>}
        </section>
        {sombre()}
      </div>
      {detailDevis}
    </>
  }

  const vueEchanges = () => (
    <section className="mc-carte">
      <h3>Échanges</h3>
      {echanges.map((x) => (
        <div key={x.id} className={`mc-mot ${x.auteur === 'client' ? 'moi' : ''}`}>
          <p>{x.texte}</p>
          <span>{x.auteur === 'client' ? 'Vous' : 'AIRA'} · {E.quand(x.cree)}</span>
        </div>
      ))}
      {!echanges.length && <p className="mc-texte">Aucun message pour le moment.</p>}
      <form className="mc-envoi" onSubmit={envoyerMessage}>
        <textarea rows={2} value={brouillon} aria-label="Votre message" placeholder="Votre message" onChange={(e) => setBrouillon(e.target.value)} />
        <button className="mc-b mc-rose" disabled={envoi || !brouillon.trim()}>Envoyer</button>
      </form>
    </section>
  )

  const vuePaiements = () => {
    const connu = E.devisVisible(d) || d.montant > 0
    const ligne = (nom, montant, regle, du, date) => (
      <div className="mc-paire">
        <span><strong>{nom}</strong><br />{connu ? `${E.fmt(montant)} FCFA` : 'Après le devis'}{date ? ` · réglé le ${E.jour(date)}` : ''}</span>
        <span className={`mc-puce ${regle ? 'ok' : du ? 'du' : ''}`}>{regle ? 'Réglé' : du ? 'À régler' : 'À venir'}</span>
      </div>
    )
    const du1 = ['acompte', 'a_acompte'].includes(d.statut), du2 = ['solde', 'a_solde'].includes(d.statut)
    return <section className="mc-carte">
      <h3>Paiements</h3>
      {ligne('Acompte', E.acompteDe(d), E.acompteRegle(d), du1, d.acompte_paye_le)}
      {ligne('Solde', E.soldeDe(d), E.soldeRegle(d), du2, d.solde_paye_le)}
      {(du1 || du2) && <div className="mc-actions">{actions()}</div>}
    </section>
  }

  const vueDocuments = () => {
    const liens = [
      E.acompteRegle(d) || d.statut === 'chez' ? ['Maquettes', 'Prototype à consulter', d.lien_maquettes] : null,
      d.statut === 'livre' ? ['Fichiers du projet', 'Livraison', d.lien_fichiers] : null,
      ['a_envoye', 'a_question'].includes(d.statut) ? ['Rapport d’audit', 'Document', d.lien_rapport] : null,
    ].filter((x) => x && x[2])
    return <>
      <section className="mc-carte">
        <h3>Documents</h3>
        {E.devisVisible(d) && <div className="mc-paire"><span><strong>Devis · version {d.version}</strong><br />{E.fmt(d.total)} FCFA</span><button type="button" className="mc-b mc-contour" onClick={() => window.print()}>Enregistrer en PDF</button></div>}
        {liens.map(([nom, sous, url]) => <div className="mc-paire" key={nom}><span><strong>{nom}</strong><br />{sous}</span><a className="mc-b mc-contour" href={url} target="_blank" rel="noreferrer">Ouvrir</a></div>)}
        {!liens.length && !E.devisVisible(d) && <p className="mc-texte">Vos documents apparaîtront ici.</p>}
      </section>
      {detailDevis}
    </>
  }

  const vueJournal = () => (
    <section className="mc-carte">
      <h3>Journal</h3>
      {[...echanges].reverse().map((x) => <div className="mc-paire" key={x.id}><span><strong>{x.auteur === 'client' ? 'Vous' : 'AIRA'}</strong><br />{x.texte}</span><span className="mc-date">{E.quand(x.cree)}</span></div>)}
      <div className="mc-paire"><span><strong>Demande envoyée</strong></span><span className="mc-date">{E.jour(d.cree || d.date_demande)}</span></div>
    </section>
  )

  const listeDemandes = () => (
    <section className="mc-carte">
      <h3>Mes demandes</h3>
      {dossiers.map((x) => (
        <Link key={x.id} to={lien('', x.id)} className={`me-demande ${x.id === d.id ? 'me-demande--actif' : 'me-demande--fin'}`}>
          <span className="me-demande__titre">{nomDemande(x)}</span><span className="me-demande__sous">{sousTitre(x)}</span><Pastille d={x} />
        </Link>
      ))}
      <Link className="mc-b mc-contour" to="/devis">Nouveau projet</Link>
      <Link className="mc-b mc-contour" to="/audit">Nouvel audit</Link>
      <button type="button" className="me-deco" onClick={sortir}>Se déconnecter</button>
    </section>
  )

  let corps
  if (!donnees) corps = <section className="mc-carte"><p className="mc-texte">{panne ? 'Impossible de charger votre espace. Vérifiez la connexion puis rechargez la page.' : 'Chargement…'}</p></section>
  else if (!d) {
    corps = <section className="mc-carte mc-grand"><h2>Aucune demande pour l’instant.</h2><p className="mc-texte">La première commence en 2 minutes.</p><div className="mc-actions"><Link className="mc-b mc-rose" to="/devis">Demander un devis</Link><Link className="mc-b mc-contour" to="/audit">Auditer mon produit</Link><button type="button" className="mc-b mc-lien" onClick={sortir}>Se déconnecter</button></div></section>
  } else corps = page === 'echanges' ? vueEchanges() : page === 'paiements' ? vuePaiements() : page === 'documents' ? vueDocuments() : page === 'journal' ? vueJournal() : page === 'demandes' || page === 'mesDemandes' ? listeDemandes() : vueEnsemble()

  const fen = fenetre && <Fenetre key={fenetre.titre} cfg={fenetre} fermer={fermer} />

  if (bureau) {
    return (
      <div className="me mc" style={{ paddingTop: haut }}>
        <MenuBlanc />
        <div className="me-page">
          <div className="me-titre">
            <div>
              <h1 className="me-h1">Mon espace.</h1>
              <svg width="230" height="18" viewBox="0 0 230 18" aria-hidden="true" className="me-vague"><path d="M4 9 C24 1 44 1 64 9 S104 17 124 9 S164 1 184 9 S210 15 226 9" fill="none" stroke="#d81e5b" strokeWidth="3" strokeLinecap="round" /></svg>
            </div>
            <p className="me-sous">{prenom ? `Bonjour ${prenom}.` : 'Bonjour.'} Voici où en est votre projet.</p>
          </div>
          <div className="me-grille">
            {d && (
              <aside className="me-aside">
                <section className="me-carte">
                  <div className="me-carte__haut"><h2 className="me-etiquette">Mes demandes</h2><Link className="me-tout" to={lien('demandes')}>Tout voir</Link></div>
                  {dossiers.slice(0, 3).map((x) => (
                    <Link key={x.id} to={lien('', x.id)} className={`me-demande ${x.id === d.id ? 'me-demande--actif' : 'me-demande--fin'}`}>
                      <span className="me-demande__titre">{nomDemande(x)}</span><span className="me-demande__sous">{sousTitre(x)}</span><Pastille d={x} />
                    </Link>
                  ))}
                  <Link to="/devis" className="me-nouvelle">+ Nouvelle demande</Link>
                  <p className="me-note">Vos coordonnées sont reprises de votre compte.</p>
                </section>
                <button type="button" className="me-deco" onClick={sortir}>Se déconnecter</button>
                <section className="me-carte">
                  <h2 className="me-question">Une question ?</h2>
                  <p className="me-texte">Écrivez-nous, une vraie personne vous répond.</p>
                  <Link to={lien('echanges')} className="me-ecrire">Écrire à l’équipe</Link>
                </section>
              </aside>
            )}
            <main className="mc-main">
              {d && <nav aria-label="Sections de la demande" className="mc-onglets">{ONGLETS.map(([k, nom]) => <Link key={nom} to={lien(k)} aria-current={page === k ? 'page' : undefined}>{nom}</Link>)}</nav>}
              {corps}
            </main>
          </div>
        </div>
        {fen}
        {toast && <div className="me-toast" role="status">{toast}</div>}
      </div>
    )
  }

  return (
    <div className="me-m mc">
      <div className="me-m__barre">
        <Link to="/" aria-label="AIRA, retour à l’accueil du site" className="mc-icone"><Icone /></Link>
        <Link to={lien('demandes')} className="mc-mes">Mes demandes<span>{dossiers.length}</span></Link>
      </div>
      <div ref={defile} className="me-m__corps">
        {d && page === '' && <p className="mc-bonjour">{prenom ? `Bonjour ${prenom}.` : 'Bonjour.'}</p>}
        {d && (page === 'journal' || page === 'demandes') && <Link className="mc-retour" to={lien('')}>← Retour</Link>}
        {corps}
        {d && page === '' && <Link className="mc-b mc-lien" to={lien('journal')}>Voir le journal</Link>}
      </div>
      {d && (
        <nav className="me-m__onglets" aria-label="Sections de la demande">
          {ONGLETS.filter((o) => o[2]).map(([k, , nom, chemin]) => (
            <Link key={nom} to={lien(k)} aria-current={page === k ? 'page' : undefined} className="mc-onglet">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={chemin} /></svg>
              <span>{nom}</span>
            </Link>
          ))}
        </nav>
      )}
      {fen}
      {toast && <div role="status" className="me-m__toast" style={{ bottom: 84 }}>{toast}</div>}
    </div>
  )
}
