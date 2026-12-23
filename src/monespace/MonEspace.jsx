import { Suspense, lazy, useCallback, useEffect, useMemo, useState, useLayoutEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { donnees } from './donnees.js'
import { useBureau } from '../bureau/useBureau.jsx'
import MonEspaceMobile from './Mobile.jsx'
import MenuBlanc from '../bureau/MenuBlanc.jsx'
import { mesure } from '../bureau/mesure.js'
import { ecrire, lire } from '../stockage.js'
import { deconnecter, synchroniser } from '../devis/compte.js'
import { messageDePaiement, payer, retourDePaiement } from '../devis/paiement.js'
import { NavCtx } from './nav.jsx'
import { ETATS, ETAT_DE_PAGE, TITRES, TEXTES_AUDIT } from './etats.jsx'
import * as Ecrans from './Ecrans.jsx'
import { A } from './nav.jsx'
import './monespace.css'

const CLE = 'espace.etat'
const PAGES = Object.keys(TITRES)
const cap = (k) => k[0].toUpperCase() + k.slice(1)

function Aside({ etat, page }) {
  const base = ETATS[etat] || ETATS.envoyee
  const e = donnees().demande && donnees().demande.audit ? { ...base, texte: TEXTES_AUDIT[etat] || base.texte } : base
  const nouveau = page === 'nouveau'
  return (
    <aside className="me-aside">
      <section className="me-carte">
        <div className="me-carte__haut"><h2 className="me-etiquette">Mes demandes</h2><A to="mesDemandes" className="me-tout">Tout voir</A></div>
        {nouveau ? (
          <p className="me-vide">Aucune demande pour l’instant. La première commence en 2 minutes.</p>
        ) : (
          <>
            <A to="main" aria-current="true" className="me-demande me-demande--actif">
              <span className="me-demande__titre">{(donnees().demande || {}).prestation || 'Ma demande'}</span>
              <span className="me-demande__sous">{!donnees().demande ? 'Votre demande' : donnees().demande.audit ? donnees().demande.appareil || 'Audit' : donnees().demande.volume ? donnees().demande.volume + ' écrans · ' + donnees().demande.complexite : 'Votre demande'}</span>
              <span className="me-pastille" style={{ background: e.bg, color: e.couleur }}>{e.icone}{e.texte}</span>
            </A>
            {!donnees().demande && (<A to="mesDemandes" className="me-demande me-demande--fin">
              <span className="me-demande__titre">Audit UX express</span>
              <span className="me-demande__sous">Rapport remis le 12 décembre</span>
              <span className="me-pastille" style={{ background: '#e4f3ea', color: '#17613c' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#17613c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Terminée
              </span>
            </A>)}
          </>
        )}
        <A to="nouveau" className="me-nouvelle">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Nouvelle demande
        </A>
        <p className="me-note">Sans repasser par le site : vos coordonnées sont déjà connues.</p>
      </section>
      <button type="button" className="me-deco" onClick={() => { deconnecter(); window.location.assign(import.meta.env.BASE_URL) }}>Se déconnecter</button>
      <section className="me-carte">
        <h2 className="me-question">Une question ?</h2>
        <p className="me-texte">Écrivez-nous, une vraie personne vous répond.</p>
        <A to="echanges" className="me-ecrire">{etat === 'envoyee' ? 'Écrire sur WhatsApp' : 'Écrire à l’équipe'}</A>
      </section>
    </aside>
  )
}

function MonEspaceBureau() {
  const navigate = useNavigate()
  const { page: param } = useParams()
  const [etat, setEtat] = useState(() => (ETATS[lire(CLE, 'envoyee')] ? lire(CLE, 'envoyee') : 'envoyee'))
  const D = useMemo(donnees, [])
  const [toast, setToast] = useState(messageDePaiement)
  const reel = !!D.demande?.dossier
  const [haut, setHaut] = useState(110)

  let page = param && PAGES.includes(param) ? param : D.demande ? ETATS[etat].page : 'nouveau'
  // avec un vrai dossier, seule la base fixe l'étape, et le paiement ne passe que par la page de paiement
  if (reel && ((ETAT_DE_PAGE[page] && ETAT_DE_PAGE[page] !== etat) || page.startsWith('paiement'))) page = ETATS[etat].page
  // l'écran affiché fixe l'état de la demande quand il en représente un
  useEffect(() => {
    const e = ETAT_DE_PAGE[page]
    if (!reel && e && e !== etat) { setEtat(e); ecrire(CLE, e) }
  }, [page]) // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [page])
  useEffect(() => {
    const m = () => setHaut(Math.round(86 * mesure().echelle))
    m(); window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 3200); return () => clearTimeout(t) }, [toast])

  const cible = useCallback((to) => (to === 'main' ? ETATS[etat].page : to), [etat])
  const urlDe = useCallback((to) => (to === '#' ? '#' : to.startsWith('/') ? to : `/mon-espace/${cible(to)}`), [cible])
  const aller = useCallback((to, externe) => {
    if (reel && (to === 'paiementAcompte' || to === 'paiementSolde')) payer(setToast)
    else if (externe || to.startsWith('/')) navigate(to)
    else navigate(`/mon-espace/${cible(to)}`)
  }, [navigate, cible, reel])
  const prevenir = useCallback((t) => setToast(t ? `« ${t} » sera actif quand le site sera relié au serveur.` : 'Action disponible bientôt.'), [])
  const ctx = useMemo(() => ({ aller, etat, page, prevenir, urlDe }), [aller, etat, page, prevenir, urlDe])

  const Contenu = Ecrans['Contenu' + cap(page)]
  const titre = TITRES[page]
  return (
    <NavCtx.Provider value={ctx}>
      <div className="me" style={{ paddingTop: haut }}>
        <MenuBlanc />
        <div className="me-page">
          <div className="me-titre">
            <div>
              <h1 className="me-h1">{titre.h1}</h1>
              <svg width="230" height="18" viewBox="0 0 230 18" aria-hidden="true" className="me-vague"><path d="M4 9 C24 1 44 1 64 9 S104 17 124 9 S164 1 184 9 S210 15 226 9" fill="none" stroke="#d81e5b" strokeWidth="3" strokeLinecap="round" /></svg>
            </div>
            <p className="me-sous">{titre.sous.replace('Bonjour Awa.', D.prenomCourt ? 'Bonjour ' + D.prenomCourt + '.' : 'Bonjour.')}</p>
          </div>
          <div className="me-grille">
            <Aside etat={etat} page={page} />
            <Suspense fallback={null}>{Contenu ? <Contenu /> : null}</Suspense>
          </div>
        </div>
        {toast && <div className="me-toast" role="status">{toast}</div>}
      </div>
    </NavCtx.Provider>
  )
}


// Mon espace n'a pas encore de version sombre : il reste clair, puis le thème choisi par la personne revient en le quittant.
function useClair() {
  useEffect(() => {
    const racine = document.documentElement
    const avant = racine.getAttribute('data-theme')
    racine.setAttribute('data-theme', 'light')
    return () => { if (avant) racine.setAttribute('data-theme', avant) }
  }, [])
}

export default function MonEspace() {
  useClair()
  const bureau = useBureau()
  // on relit le dossier à chaque visite, avant d'afficher la page
  const [pret, setPret] = useState(() => !lire('compte', null))
  useEffect(() => { if (!pret) synchroniser().then(retourDePaiement).finally(() => setPret(true)) }, [pret])
  if (!lire('session', false) || !lire('compte', null)) return <Navigate to="/connexion" replace />
  if (!pret) return <div style={{ minHeight: '100vh' }} />
  return bureau ? <MonEspaceBureau /> : <MonEspaceMobile />
}
