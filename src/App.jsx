import { useEffect, useRef, useState } from 'react'
import { lire } from './stockage.js'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import MenuOverlay from './components/MenuOverlay.jsx'
import TravauxSites from './pages/TravauxSites.jsx'
import TravauxApplications from './pages/TravauxApplications.jsx'
import { AccueilA, OffresA, TravauxA, EtudeJangIAA, EtudeKerA, EtudeNattA, EtudeNdawalA, EtudeWerA, EtudeYoonA, AProposA, CHEMINS_BUREAU } from './bureau/routes.jsx'
import { useBureau } from './bureau/useBureau.jsx'
import APrevoir from './pages/APrevoir.jsx'
import Animations from './animations/Animations.jsx'
import CurseurEau from './curseur/CurseurEau.jsx'
import Tunnel from './tunnel/Tunnel.jsx' // nouveau tunnel de devis (l'ancien reste dans src/devis et src/bureau/devis)
import AcompteDevis from './audit/AcompteDevis.jsx'
import ProjetRoutes from './projet/ProjetRoutes.jsx'
import MonEspace from './monespace/MonEspace.jsx' // nouveau Mon espace (l'ancien reste dans src/espace et src/bureau)
import AuditRoutes from './audit/AuditRoutes.jsx'
import Connexion from './devis/Connexion.jsx'
import CodeAcces from './devis/CodeAcces.jsx'
import MonEspaceBureau from './bureau/EspaceBureau.jsx'
import ConnexionBureau from './bureau/ConnexionBureau.jsx'
import AideWhatsApp from './devis/AideWhatsApp.jsx'

const TITRES = {
  '/': 'AIRA',
  '/offres': 'Offres · AIRA',
  '/travaux': 'Travaux · AIRA',
  '/travaux/sites': 'Travaux, sites · AIRA',
  '/travaux/applications': 'Travaux, applications · AIRA',
  '/a-propos': 'À propos · AIRA',
  '/devis': 'Demander un devis · AIRA',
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
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setMenuOuvert(false)
    const meme = precedent.current !== null && precedent.current !== pathname && famille(precedent.current) === famille(pathname)
    precedent.current = pathname
    if (!meme) window.scrollTo(0, 0)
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

  useEffect(() => {
    document.body.style.overflow = menuOuvert ? 'hidden' : ''
    const surEchap = (e) => e.key === 'Escape' && setMenuOuvert(false)
    window.addEventListener('keydown', surEchap)
    return () => window.removeEventListener('keydown', surEchap)
  }, [menuOuvert])

  // Le parcours « Demander un devis » a ses propres barres : ni en-tête ni pied de page du site.
  const bureau = useBureau()
  const pageBureau = bureau && (CHEMINS_BUREAU.includes(pathname) || pathname === '/devis' || pathname.startsWith('/devis/') || pathname === '/audit' || pathname.startsWith('/audit/') || pathname === '/mon-espace' || pathname.startsWith('/mon-espace/') || pathname === '/connexion' || pathname.startsWith('/connexion/'))
  const parcoursDevis = pageBureau || pathname === '/devis' || pathname.startsWith('/devis/') || pathname === '/audit' || pathname.startsWith('/audit/') || pathname === '/mon-espace' || pathname.startsWith('/mon-espace/') || pathname.startsWith('/projet/') || pathname === '/aide' || pathname === '/connexion' || pathname.startsWith('/connexion/')

  return (
    <div className={pageBureau ? "app app--bureau" : "app"}>
      <Animations />
      <CurseurEau />
      {(!parcoursDevis || (!bureau && (pathname === '/devis' || pathname.startsWith('/devis/') || pathname === '/connexion' || pathname.startsWith('/connexion/') || pathname === '/aide'))) && <Header onMenu={() => setMenuOuvert(true)} />}
      <Routes>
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
        <Route path="/travaux/sites" element={<TravauxSites />} />
        <Route path="/travaux/applications" element={<TravauxApplications />} />
        <Route path="/travaux/jang-ia" element={<EtudeJangIAA />} />
        <Route path="/travaux/ker" element={<EtudeKerA />} />
        <Route path="/travaux/natt" element={<EtudeNattA />} />
        <Route path="/travaux/ndawal" element={<EtudeNdawalA />} />
        <Route path="/travaux/wer" element={<EtudeWerA />} />
        <Route path="/travaux/yoon" element={<EtudeYoonA />} />
        <Route path="/a-propos" element={<AProposA />} />
        <Route path="*" element={<APrevoir />} />
      </Routes>
      {!parcoursDevis && pathname !== '/mon-espace' && <Footer />}
      {menuOuvert && <MenuOverlay onClose={() => setMenuOuvert(false)} demandes={pathname === '/mon-espace' ? () => { setMenuOuvert(false); navigate('/mon-espace?fenetre=demandes') } : undefined} />}
    </div>
  )
}
