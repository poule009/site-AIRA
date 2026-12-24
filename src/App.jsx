import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { rafraichirTheme } from './theme/theme.js'
import { lire } from './stockage.js'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MenuOverlay from './components/MenuOverlay.jsx'
import useEnTeteCache from './components/useEnTeteCache.js'
import { AccueilA, OffresA, TravauxA, EtudeJangIAA, EtudeKerA, EtudeNattA, EtudeNdawalA, EtudeWerA, EtudeYoonA, AProposA, CHEMINS_BUREAU } from './bureau/routes.jsx'
import { useBureau } from './bureau/useBureau.jsx'
import Animations from './animations/Animations.jsx'
import { allerEnHaut } from './animations/defilement.js'
import CurseurAira from './curseur/CurseurAira.jsx'
import { useGlisse } from './glisse.js'

// Ces parties ne sont téléchargées que lorsqu'on les ouvre.
const APrevoir = lazy(() => import('./pages/APrevoir.jsx'))
const Tunnel = lazy(() => import('./tunnel/Tunnel.jsx'))
const MonEspace = lazy(() => import('./monespace/MonEspace.jsx'))
const AuditRoutes = lazy(() => import('./audit/AuditRoutes.jsx'))
const Connexion = lazy(() => import('./devis/Connexion.jsx'))
const CodeAcces = lazy(() => import('./devis/CodeAcces.jsx'))
const ConnexionBureau = lazy(() => import('./bureau/ConnexionBureau.jsx'))
const AideWhatsApp = lazy(() => import('./devis/AideWhatsApp.jsx'))
const Admin = lazy(() => import('./admin/Admin.jsx'))
const AiraPublic = lazy(() => import('./aira/AiraPublic.jsx'))

const TITRES = {
  '/': 'AIRA',
  '/offres': 'Offres · AIRA',
  '/travaux': 'Travaux · AIRA',
  '/travaux/sites': 'Travaux, sites · AIRA',
  '/travaux/applications': 'Travaux, applications · AIRA',
  '/a-propos': 'À propos · AIRA',
  '/devis': 'Demander un devis · AIRA',
  '/travaux/jang-ia': 'Jàng IA, étude de cas · AIRA',
  '/travaux/ker': 'Kër, étude de cas · AIRA',
  '/travaux/natt': 'Natt, étude de cas · AIRA',
  '/travaux/ndawal': 'Ndawal, étude de cas · AIRA',
  '/travaux/wer': 'Wér, étude de cas · AIRA',
  '/travaux/yoon': 'Yoon, étude de cas · AIRA',
  '/audit': 'Audit UX express · AIRA',
  '/connexion': 'Connexion · AIRA',
  '/connexion/email': 'Connexion · AIRA',
  '/connexion/code': 'Connexion · AIRA',
  '/mon-espace': 'Mon espace · AIRA',
  '/aide': 'Aide · AIRA',
}

// Écrans qui ne sont que des variantes d'une même fenêtre (WhatsApp ↔ e-mail, saisie, erreur…) :
// on y reste à la même hauteur de page au lieu de remonter en haut, pour que ça ne ressemble pas à un changement de page.
const famille = (p) => {
  const s = p.split('/').filter(Boolean)
  if (s[0] === 'audit' && s.length > 2) return '/audit/' + (s[1] === 'devis' ? s.slice(1, 3).join('/') : s[1])
  if (s[0] === 'devis' && s[1] === 'coordonnees') return '/devis/coordonnees'
  if (s[0] === 'devis' && s[2] === 'autre') return '/devis/autre'
  if (s[0] === 'devis' && s[1] === 'aide') return '/devis/aide/' + s[2]
  return p
}

export default function App() {
  const precedent = useRef(null)
  const [menuOuvert, setMenuOuvert] = useState(false)
  const location = useGlisse(famille) // la page affichée : elle change au moment où le passage glissé commence
  const { pathname } = location
  useEnTeteCache(pathname)
  const navigate = useNavigate()

  // useLayoutEffect : on est déjà en haut quand la nouvelle page s'affiche, elle ne saute pas.
  useLayoutEffect(() => {
    rafraichirTheme()
    setMenuOuvert(false)
    const meme = precedent.current !== null && precedent.current !== pathname && famille(precedent.current) === famille(pathname)
    precedent.current = pathname
    if (!meme) allerEnHaut()
    document.title = TITRES[pathname] ?? (pathname.startsWith('/devis/') ? 'Demander un devis · AIRA' : 'AIRA')
  }, [pathname])

  // Connecté, « Mon espace » ouvre directement l'espace au lieu de redemander un code
  useEffect(() => {
    const surClic = (e) => {
      const a = e.target.closest && e.target.closest('a[href$="/connexion"]')
      if (!a || e.defaultPrevented || !/Mon espace/.test(a.textContent) || !lire('session', false)) return
      e.preventDefault(); e.stopPropagation()
      navigate('/mon-espace')
    }
    document.addEventListener('click', surClic, true)
    return () => document.removeEventListener('click', surClic, true)
  }, [navigate])

  // Le haut des écrans « demande » ouvre le même menu que le reste du site.
  useEffect(() => {
    const ouvrir = () => setMenuOuvert(true)
    window.addEventListener('aira:menu', ouvrir)
    return () => window.removeEventListener('aira:menu', ouvrir)
  }, [])
  useEffect(() => {
    document.body.style.overflow = menuOuvert ? 'hidden' : ''
    const surEchap = (e) => e.key === 'Escape' && setMenuOuvert(false)
    window.addEventListener('keydown', surEchap)
    return () => window.removeEventListener('keydown', surEchap)
  }, [menuOuvert])

  const bureau = useBureau()

  // L'administration a sa propre mise en page : ni en-tête, ni menu, ni animations du site.
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return <Suspense fallback={<div style={{ minHeight: '100vh' }} />}><Admin /></Suspense>
  }

  // Le parcours « Demander un devis » a ses propres barres : ni en-tête ni pied de page du site.
  const pageBureau = bureau && (CHEMINS_BUREAU.includes(pathname) || pathname === '/devis' || pathname.startsWith('/devis/') || pathname === '/audit' || pathname.startsWith('/audit/') || pathname === '/mon-espace' || pathname.startsWith('/mon-espace/') || pathname === '/connexion' || pathname.startsWith('/connexion/'))
  const parcoursDevis = pageBureau || pathname === '/devis' || pathname.startsWith('/devis/') || pathname === '/audit' || pathname.startsWith('/audit/') || pathname === '/mon-espace' || pathname.startsWith('/mon-espace/') || pathname.startsWith('/projet/') || pathname === '/aide' || pathname === '/connexion' || pathname.startsWith('/connexion/')

  // Aira : sur les pages qu'on visite, pas pendant qu'on remplit un formulaire
  const publique = ['/', '/offres', '/a-propos', '/audit'].includes(pathname) || pathname === '/travaux' || pathname.startsWith('/travaux/')

  return (
    <div className={pageBureau ? "app app--bureau" : "app"}>
      <CurseurAira />
      {(!parcoursDevis || (!bureau && (pathname === '/devis/verification' || pathname === '/connexion' || pathname.startsWith('/connexion/') || pathname === '/aide'))) && <Header onMenu={() => setMenuOuvert(true)} />}
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
      <Routes location={location}>
        <Route path="/devis/*" element={<Tunnel />} />
        <Route path="/audit/*" element={<AuditRoutes onMenu={() => setMenuOuvert(true)} />} />
        <Route path="/projet/*" element={<Navigate to="/mon-espace" replace />} />
        <Route path="/mon-espace" element={<MonEspace />} />
        <Route path="/mon-espace/:page" element={<MonEspace />} />
        <Route path="/connexion/*" element={bureau ? <ConnexionBureau /> : (
          <Routes>
            <Route index element={<Connexion />} />
            <Route path="code" element={<CodeAcces />} />
            <Route path="*" element={<Navigate to="/connexion" replace />} />
          </Routes>
        )} />
        <Route path="/aide" element={<AideWhatsApp />} />
        <Route path="/" element={<AccueilA />} />
        <Route path="/offres" element={<OffresA />} />
        <Route path="/travaux" element={<TravauxA />} />
        <Route path="/travaux/sites" element={<TravauxA />} />
        <Route path="/travaux/applications" element={<TravauxA />} />
        <Route path="/travaux/jang-ia" element={<EtudeJangIAA />} />
        <Route path="/travaux/ker" element={<EtudeKerA />} />
        <Route path="/travaux/natt" element={<EtudeNattA />} />
        <Route path="/travaux/ndawal" element={<EtudeNdawalA />} />
        <Route path="/travaux/wer" element={<EtudeWerA />} />
        <Route path="/travaux/yoon" element={<EtudeYoonA />} />
        <Route path="/a-propos" element={<AProposA />} />
        <Route path="*" element={<APrevoir />} />
      </Routes>
      {!parcoursDevis && !pathname.startsWith('/mon-espace') && <Footer />}
      {/* Placé ici pour démarrer les animations une fois la page arrivée */}
      <Animations pathname={pathname} />
      </Suspense>
      {publique && !menuOuvert && <Suspense fallback={null}><AiraPublic /></Suspense>}
      {menuOuvert && <MenuOverlay onClose={() => setMenuOuvert(false)} demandes={pathname === '/mon-espace' ? () => { setMenuOuvert(false); navigate('/mon-espace/demandes') } : undefined} />}
    </div>
  )
}
