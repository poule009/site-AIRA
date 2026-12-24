// Mon espace, branché sur les vraies données : le même dessin que la page de test validée (« Ce que voit Awa »).
// Ordinateur : « Mes projets » et « Une question ? » à gauche, le projet à droite. Téléphone : une page à la fois.
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import AiraClient from '../aira/AiraClient.jsx'
import Icone from '../components/Icone.jsx'
import MenuBlanc from '../bureau/MenuBlanc.jsx'
import { mesure } from '../bureau/mesure.js'
import { deconnecter } from '../devis/compte.js'
import { messageDePaiement, payer } from '../devis/paiement.js'
import { urlWhatsApp } from '../devis/whatsapp.js'
import { agirSurDossier, lireMonEspace } from './client.js'
import * as E from './etapes.js'
import './client.css'

const ONDE = 'M0 10 Q6.25 2 12.5 10 T25 10 T37.5 10 T50 10 T62.5 10 T75 10 T87.5 10 T100 10'
const titreDe = (d) => (E.estAudit(d) ? 'Audit de votre site' : (d.quoi || d.prestation || 'Votre projet').split(' · ')[0])
const ordre = (L) => [...L].sort((a, b) => (E.pourLeClient(b).qui === 'client') - (E.pourLeClient(a).qui === 'client'))
const COURT = 90
const court = (t) => (t.length > COURT ? `${t.slice(0, COURT - 1)}…` : t)

function Pastille({ d }) {
  const q = E.pourLeClient(d).qui
  return q === 'client' ? <span className="mc-puce du">À vous</span> : q === 'fini' ? <span className="mc-puce ok">Terminé</span> : <span className="mc-puce">AIRA travaille</span>
}

function Frise({ d }) {
  const noms = E.etapesDe(d), ici = E.etapeDe(d)
  const plein = Math.min(100, (ici / (noms.length - 1)) * 100), id = `mc-onde-${d.id}`
  return (
    <div className="mc-frise">
      <svg className="mc-onde" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <defs><clipPath id={id}><rect x="0" y="0" width={plein} height="20" /></clipPath></defs>
        <path d={ONDE} className="fond" /><path d={ONDE} className="plein" clipPath={`url(#${id})`} />
      </svg>
      <ol>{noms.map((n, k) => <li key={n} className={k < ici ? 'fait' : k === ici ? 'ici' : ''} aria-current={k === ici ? 'step' : undefined}><i />{n}</li>)}</ol>
    </div>
  )
}

export default function Client({ bureau }) {
  const navigate = useNavigate()
  const { page = '' } = useParams()
  const [params] = useSearchParams()
  const [donnees, setDonnees] = useState(null)
  const [panne, setPanne] = useState(false)
  const [toast, setToast] = useState(messageDePaiement)
  const [fait, setFait] = useState('')
  const [attente, setAttente] = useState(false)
  const [haut, setHaut] = useState(110)
  const [aCommente, setACommente] = useState(false)

  const charger = useCallback(async () => {
    try {
      setDonnees(await lireMonEspace())
      setPanne(false)
    } catch (e) {
      if (e.message === 'session') navigate('/connexion', { replace: true })
      else setPanne(true)
    }
  }, [navigate])
  // ce que fait AIRA apparaît sans recharger la page
  useEffect(() => {
    charger()
    const t = setInterval(charger, 30000)
    window.addEventListener('focus', charger)
    return () => { clearInterval(t); window.removeEventListener('focus', charger) }
  }, [charger])
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 5000); return () => clearTimeout(t) }, [toast])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); setACommente(false) }, [page, params])
  useEffect(() => {
    const m = () => setHaut(Math.round(86 * mesure().echelle))
    m(); window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const dossiers = ordre(donnees?.dossiers || [])
  const d = dossiers.find((x) => x.id === params.get('d')) || dossiers[0]
  const lien = (p, id = d?.id) => `/mon-espace${p ? `/${p}` : ''}${id ? `?d=${id}` : ''}`
  const prenom = (d?.prenom || '').split(' ')[0]
  const sortir = () => { deconnecter(); window.location.assign(import.meta.env.BASE_URL) }
  const wa = urlWhatsApp(`Bonjour AIRA, j’ai une question sur mon projet${d ? ` « ${titreDe(d)} »` : ''}.`)

  // une action du client, puis la page « C'est fait »
  const agir = async (pas, message) => {
    setAttente(true)
    try {
      for (const [action, texte, ecran] of pas) await agirSurDossier(d.id, action, texte, ecran)
      setFait(message)
      navigate(lien(''))
    } catch (e) {
      setToast('Rien n’a été envoyé. Vérifiez la connexion puis réessayez.')
    }
    await charger()
    setAttente(false)
  }
  const regler = async (accepter) => {
    setAttente(true)
    try {
      if (accepter) await agirSurDossier(d.id, 'accepter')
      await payer(setToast, d.id)
    } catch (e) {
      setToast('Le paiement n’a pas pu s’ouvrir. Réessayez dans un instant.')
    }
    await charger()
    setAttente(false)
  }

  const retour = (texte = 'Mon projet', p = '') => <Link className="mc-retour" to={lien(p)} onClick={() => setFait('')}>← {texte}</Link>
  const question = <p className="mc-sur">Une question ? <a href={wa} target="_blank" rel="noreferrer">Écrire à AIRA sur WhatsApp</a></p>

  // « Ce qui s'est passé » : les derniers échanges du dossier
  const histoire = () => {
    const L = (donnees?.echanges || []).filter((x) => x.dossier_id === d.id).map((x) => [E.jour(x.cree), x.texte])
    return [...L, [E.jour(d.cree), 'Demande envoyée']].slice(-4).reverse()
  }

  const vueProjet = () => {
    const c = E.pourLeClient(d)
    const tete = (
      <section className="mc-carte mc-large">
        <p className="mc-sur">{titreDe(d)}</p>
        <h2>{c.titre}</h2>
        {c.texte && <p className="mc-texte">{c.texte}</p>}
        {c.bouton && (c.page ? <Link className="mc-b mc-rose" to={lien(c.page)}>{c.bouton}</Link> : <a className="mc-b mc-rose" href={c.lien} target="_blank" rel="noreferrer">{c.bouton}</a>)}
        <Frise d={d} />
      </section>
    )
    const hist = (
      <section className="mc-carte">
        <p className="mc-sur">Ce qui s’est passé</p>
        {histoire().map(([q, t], k) => <div className="mc-paire" key={k}><span>{q}</span><b>{court(t)}</b></div>)}
      </section>
    )
    const argent = (
      <section className="mc-carte">
        <p className="mc-sur">Paiements</p>
        {d.total > 0
          ? <><div className="mc-paire"><span>Total</span><b>{E.F(d.total)}</b></div><div className="mc-paire"><span>Payé</span><b>{E.F(E.paye(d))}</b></div><div className="mc-paire"><span>Reste</span><b>{E.F(d.total - E.paye(d))}</b></div></>
          : <p className="mc-texte">Le prix arrive avec votre devis.</p>}
      </section>
    )
    if (fait) {
      return (
        <section className="mc-carte mc-fait">
          <span className="mc-coche" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
          <h2>C’est fait</h2>
          <p className="mc-texte">{fait}</p>
          <p className="mc-texte"><b>Ensuite :</b> {c.texte || c.titre}</p>
          <button type="button" className="mc-b mc-rose" onClick={() => setFait('')}>Revenir à mon projet</button>
        </section>
      )
    }
    return bureau ? <div className="mc-case">{tete}{hist}{argent}</div> : <>{dossiers.length > 1 && retour('Mes projets', 'projets')}{tete}{hist}{question}</>
  }

  const vueDevis = () => {
    const ecrans = d.lignes.filter((l) => l.prix === undefined), extras = d.lignes.filter((l) => l.prix !== undefined)
    const prixEcrans = d.terrain || d.tests ? 0 : d.total - extras.reduce((s, l) => s + l.prix, 0)
    const accepte = ['acompte', 'a_acompte'].includes(d.statut)
    return (
      <>{retour()}
        <section className="mc-carte">
          <p className="mc-sur">{titreDe(d)}</p>
          <h2>Votre devis</h2>
          {E.estAudit(d)
            ? <div className="mc-paire"><span>Audit UX express</span><b>{E.F(d.total)}</b></div>
            : <>
              {ecrans.length > 0 && <div className="mc-paire"><span>{ecrans.length} écran{ecrans.length > 1 ? 's' : ''}</span><b>{prixEcrans > 0 ? E.F(prixEcrans) : 'Compris'}</b></div>}
              {extras.map((l, k) => <div className="mc-paire" key={k}><span>{l.n}</span><b>{E.F(l.prix)}</b></div>)}
              {d.terrain && <div className="mc-paire"><span>Recherche terrain (1 jour)</span><b>Compris</b></div>}
              {d.tests && <div className="mc-paire"><span>Test avec 5 utilisateurs</span><b>Compris</b></div>}
            </>}
          <div className="mc-paire mc-total"><b>Total</b><b>{E.F(d.total)}</b></div>
          <div className="mc-paire"><span>Pour commencer</span><b>{E.F(E.acompteDe(d))}</b></div>
          <div className="mc-paire"><span>À la fin</span><b>{E.F(E.soldeDe(d))}</b></div>
          {!E.estAudit(d) && <p className="mc-texte mc-petit">2 tours de retouches compris.</p>}
          <div className="mc-bas">
            <button type="button" className="mc-b mc-rose" disabled={attente} onClick={() => regler(!accepte)}>{accepte ? `Payer ${E.F(E.acompteDe(d))}` : `Accepter et payer ${E.F(E.acompteDe(d))}`}</button>
            {!accepte && <p className="mc-sur"><a href={urlWhatsApp(`Bonjour AIRA, j’aimerais un changement sur mon devis « ${titreDe(d)} » : `)} target="_blank" rel="noreferrer">Demander un changement</a></p>}
          </div>
        </section>
      </>
    )
  }

  const vueMaquettes = () => {
    const noms = d.lignes.filter((l) => l.prix === undefined).map((l) => l.n)
    const ecrans = noms.length ? noms : ['Maquettes']
    const envoyer = (ev) => {
      ev.preventDefault()
      const coms = ecrans.map((e, k) => [e, ev.target.elements[`com-${k}`].value.trim()]).filter(([, t]) => t)
      if (coms.length) agir(coms.map(([e, t]) => ['commenter', t, e]), coms.length > 1 ? `AIRA a reçu vos ${coms.length} commentaires.` : 'AIRA a reçu votre commentaire.')
      else agir([['valider']], 'Vous avez validé vos maquettes.')
    }
    return (
      <>{retour()}
        <p className="mc-sur">{titreDe(d)}</p>
        <h2 className="mc-h2">Vos maquettes</h2>
        <p className="mc-texte">Écrivez sous un écran ce qu’il faut changer. Laissez vide ce qui vous plaît.</p>
        {d.lien_maquettes && <a className="mc-b mc-contour" href={d.lien_maquettes} target="_blank" rel="noreferrer">Ouvrir les maquettes</a>}
        <form onSubmit={envoyer} onInput={(ev) => setACommente([...ev.currentTarget.querySelectorAll('textarea')].some((t) => t.value.trim()))}>
          <div className="mc-ecrans">
            {ecrans.map((e, k) => (
              <section className="mc-carte" key={k}>
                <div className="mc-ecran" aria-hidden="true">{e}</div>
                <label htmlFor={`com-${k}`}>Votre commentaire sur « {e} »</label>
                <textarea id={`com-${k}`} name={`com-${k}`} rows={2} />
              </section>
            ))}
          </div>
          <div className="mc-bas"><button className="mc-b mc-rose" disabled={attente}>{aCommente ? 'Envoyer mes commentaires' : 'Tout me convient, valider'}</button></div>
        </form>
      </>
    )
  }

  const vueSolde = () => {
    const site = !E.estAudit(d), reste = d.total - E.paye(d)
    return (
      <>{retour()}
        <section className="mc-carte">
          <p className="mc-sur">{titreDe(d)}</p>
          <h2>{site ? 'Valider et payer le solde' : 'Payer le solde'}</h2>
          <div className="mc-paire"><span>Total</span><b>{E.F(d.total)}</b></div>
          <div className="mc-paire"><span>Déjà payé</span><b>{E.F(E.paye(d))}</b></div>
          <div className="mc-paire mc-total"><b>Reste à payer</b><b>{E.F(reste)}</b></div>
          <p className="mc-texte mc-petit">{site ? 'En payant, vous validez vos maquettes. AIRA vous livre ensuite vos fichiers.' : 'Votre rapport s’ouvre dès le paiement.'}</p>
          <div className="mc-bas"><button type="button" className="mc-b mc-rose" disabled={attente} onClick={() => regler(false)}>Payer {E.F(reste)}</button></div>
        </section>
      </>
    )
  }

  const vueProjets = () => (
    <>
      <p className="mc-sur">{prenom ? `Bonjour ${prenom}` : 'Bonjour'}</p>
      <h2 className="mc-h2">Vos projets</h2>
      {dossiers.map((x) => (
        <Link key={x.id} className="mc-ligne" to={lien('', x.id)}>
          <span><b>{titreDe(x)}</b><span>{E.pourLeClient(x).titre}</span></span><Pastille d={x} />
        </Link>
      ))}
      {question}
    </>
  )

  // la page demandée n'existe que si le dossier en est à cette étape
  const c = d && E.pourLeClient(d)
  const vue = !d ? null
    : page === 'projets' && !bureau ? vueProjets()
      : page === 'devis' && ['envoye', 'a_devis', 'acompte', 'a_acompte'].includes(d.statut) ? vueDevis()
        : page === 'maquettes' && d.statut === 'chez' ? vueMaquettes()
          : page === 'solde' && c.page === 'solde' ? vueSolde()
            : vueProjet()

  let corps
  if (!donnees) corps = <section className="mc-carte"><p className="mc-texte">{panne ? 'Impossible de charger votre espace. Vérifiez la connexion puis rechargez la page.' : 'Chargement…'}</p></section>
  else if (!d) corps = <section className="mc-carte"><h2>Aucun projet pour l’instant.</h2><p className="mc-texte">Le premier commence en 2 minutes.</p><Link className="mc-b mc-rose" to="/devis">Démarrer mon projet</Link></section>
  else corps = vue

  const avis = toast && <div className="mc-toast" role="status">{toast}</div>

  const aira = donnees && <AiraClient d={d} dossiers={dossiers} bureau={bureau} wa={wa} />

  if (bureau) {
    return (
      <div className="mc mc-pc" style={{ paddingTop: haut }}>
        <MenuBlanc />
        <div className="mc-page">
          <div className="mc-titre">
            <div><h1>Mon espace</h1><p>{prenom ? `Bonjour ${prenom}.` : 'Bonjour.'} Voici où en sont vos projets.</p></div>
            <button type="button" className="mc-lien" onClick={sortir}>Se déconnecter</button>
          </div>
          <div className="mc-grille">
            <aside>
              <section className="mc-carte">
                <p className="mc-tt">Mes projets</p>
                {dossiers.map((x) => (
                  <Link key={x.id} to={lien('', x.id)} onClick={() => setFait('')} className={`mc-proj ${x.id === d?.id ? 'on' : ''}`} aria-current={x.id === d?.id ? 'true' : undefined}>
                    <b>{titreDe(x)}</b><span>{E.pourLeClient(x).titre}</span><Pastille d={x} />
                  </Link>
                ))}
              </section>
              <section className="mc-carte">
                <b>Une question ?</b>
                <p className="mc-sur">Une vraie personne vous répond sur WhatsApp.</p>
                <a className="mc-b mc-contour mc-plein" href={wa} target="_blank" rel="noreferrer">Écrire à AIRA</a>
              </section>
            </aside>
            <main className="mc-corps">{corps}</main>
          </div>
        </div>
        {aira}
        {avis}
      </div>
    )
  }

  return (
    <div className="mc mc-tel">
      <div className="mc-barre">
        <Link to="/" aria-label="AIRA, retour à l’accueil du site" className="mc-icone"><Icone /></Link>
        <button type="button" className="mc-lien" onClick={sortir}>Se déconnecter</button>
      </div>
      <div className="mc-corps">{corps}</div>
      {aira}
      {avis}
    </div>
  )
}
