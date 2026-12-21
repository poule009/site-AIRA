import { avecBase } from '../base.js'
import { mesure } from './mesure.js'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './interactions.css'
import { createRoot } from 'react-dom/client'
import MenuBlanc from './MenuBlanc.jsx'
import BoutonTheme from '../theme/BoutonTheme.jsx'
import { urlWhatsApp } from '../devis/whatsapp.js'

// Ajoute le comportement (survol, clic, loupe…) aux pages dessinées, sans toucher au code généré.
export function avecInteractions(Page, installer) {
  return function PageInteractive(props) {
    const ref = useRef(null)
    const nav = useNavigate()
    useEffect(() => {
      if (!ref.current) return undefined
      // Le mode développement de React monte chaque page deux fois ; on installe après ce double montage, une seule fois.
      let fin
      const t = setTimeout(() => { if (ref.current) fin = installer(ref.current, nav) }, 0)
      return () => { clearTimeout(t); if (typeof fin === 'function') fin() }
    }, [nav])
    return (
      <div ref={ref}>
        <Page {...props} />
      </div>
    )
  }
}

const borner = (v, a, b) => Math.max(a, Math.min(b, v))

function ecouteur(liste) {
  return (el, ev, fn) => {
    if (!el) return
    el.addEventListener(ev, fn)
    liste.push(() => el.removeEventListener(ev, fn))
  }
}

// Table lumineuse : la lumière suit la souris.
function tableLumineuse(el, on) {
  if (!el) return
  const lumiere = (x, y) => `radial-gradient(ellipse 63% 50% at ${x}% ${y}%, #ffffff 0%, #f7f7fa 50%, #e7e6ee 100%)`
  on(el, 'mousemove', (e) => {
    const r = el.getBoundingClientRect()
    el.style.background = lumiere(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
  })
  on(el, 'mouseleave', () => { el.style.background = '' })
}

function lienSurZone(parent, { gauche, haut, largeur, hauteur, vers, nav, etiquette, cadre }) {
  const a = document.createElement('a')
  a.className = 'ia-lien' + (cadre ? ' ia-lien--cadre' : '')
  a.href = avecBase(vers)
  a.setAttribute('aria-label', etiquette)
  Object.assign(a.style, { left: gauche + 'px', top: haut + 'px', width: largeur + 'px', height: hauteur + 'px', zIndex: 3 })
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    nav(vers)
  })
  parent.appendChild(a)
  return () => a.remove()
}

function installerAccueil(racine, nav) {
  const fin = []
  const on = ecouteur(fin)
  const q = (c) => racine.querySelector('.bureauaccueil__' + c)

  // ---- Loupe avant / après
  const maquette = q('maquette-avant-apres-1')
  const ecran = q('ecran-1')
  const loupe = q('apres-loupe-1')
  const apres = q('apres-1')
  const etiquette = q('etiquette-apres-1')
  const DEFAUT = { x: 225, y: 163 }
  const poser = (lx, ly) => {
    if (!loupe) return
    loupe.style.left = lx + 'px'
    loupe.style.top = ly + 'px'
    if (apres) { apres.style.left = -lx + 'px'; apres.style.top = -ly + 'px' }
    if (etiquette) { etiquette.style.left = lx + 96 + 'px'; etiquette.style.top = ly - 14 + 'px' }
  }
  poser(DEFAUT.x, DEFAUT.y)
  if (maquette && ecran && loupe) {
    const suivre = (e) => {
      const r = ecran.getBoundingClientRect()
      const echelle = r.width / ecran.offsetWidth || 1
      const x = (e.clientX - r.left) / echelle
      const y = (e.clientY - r.top) / echelle
      poser(borner(x - 125, 0, ecran.offsetWidth - 250), borner(y - 125, 0, ecran.offsetHeight - 250))
    }
    on(maquette, 'pointermove', suivre)
    on(maquette, 'pointerdown', suivre)
    on(maquette, 'pointerleave', () => poser(DEFAUT.x, DEFAUT.y))
  }

  // ---- Table lumineuse
  tableLumineuse(q('table-lumineuse-1'), on)

  // ---- Exposition : chaque projet ouvre son étude de cas
  const zone = (debut, fin_) => {
    const a = q(debut); const b = q(fin_)
    if (!a || !b) return null
    const gauche = Math.min(a.offsetLeft, b.offsetLeft)
    const droite = Math.max(a.offsetLeft + a.offsetWidth, b.offsetLeft + b.offsetWidth)
    return { parent: a.offsetParent, gauche: gauche - 6, haut: a.offsetTop - 12, largeur: droite - gauche + 12, hauteur: b.offsetTop - a.offsetTop + 14 }
  }
  const LIGNES = [
    ['ker', '02-1', 'filet-2', 'Kër'], ['wer', '03-1', 'filet-3', 'Wér'], ['yoon', '04-1', 'filet-4', 'Yoon'],
    ['ndawal', '05-1', 'filet-5', 'Ndawal'], ['natt', '06-1', 'filet-6', 'Natt'],
  ]
  LIGNES.forEach(([slug, d, f, nom]) => {
    const z = zone(d, f)
    if (z) fin.push(lienSurZone(z.parent, { ...z, vers: '/travaux/' + slug, nav, etiquette: 'Voir le projet ' + nom }))
  })
  const cadre = q('cadre-exposition-1')
  if (cadre) fin.push(lienSurZone(cadre.offsetParent, { gauche: cadre.offsetLeft, haut: cadre.offsetTop, largeur: cadre.offsetWidth, hauteur: cadre.offsetHeight, vers: '/travaux/jang-ia', nav, etiquette: 'Voir le projet Jàng IA', cadre: true }))
  const zj = zone('filet-rose-1', 'une-application-pour-les-adu-1')
  if (zj) {
    const dernier = q('une-application-pour-les-adu-1')
    fin.push(lienSurZone(zj.parent, { ...zj, hauteur: dernier.offsetTop + dernier.offsetHeight - q('filet-rose-1').offsetTop + 8, vers: '/travaux/jang-ia', nav, etiquette: 'Voir le projet Jàng IA' }))
  }
  const visiter = q('visiter-l-exposition-6-proje-1')
  if (visiter) fin.push(lienSurZone(visiter.offsetParent, { gauche: visiter.offsetLeft - 8, haut: visiter.offsetTop - 8, largeur: visiter.offsetWidth + 16, hauteur: visiter.offsetHeight + 16, vers: '/travaux', nav, etiquette: 'Visiter l’exposition' }))

  return () => fin.forEach((f) => f())
}

function installerTravaux(racine, nav) {
  const fin = []
  const on = ecouteur(fin)
  const q = (c) => racine.querySelector('.bureautravaux__' + c)
  tableLumineuse(q('table-lumineuse-1'), on)

  const PROJETS = ['jang-ia', 'ker', 'wer', 'yoon', 'natt', 'ndawal']
  const SITES = ['wer', 'ndawal']
  PROJETS.forEach((slug) => {
    const carte = q('tirage-' + slug + '-1')
    if (!carte) return
    carte.setAttribute('role', 'link')
    carte.setAttribute('tabindex', '0')
    const aller = () => nav('/travaux/' + slug)
    on(carte, 'click', aller)
    on(carte, 'keydown', (e) => { if (e.key === 'Enter') aller() })
  })

  // Filtres Tous / Sites / Applications
  const pastilles = { tous: q('filtre-tous-6-1'), sites: q('filtre-sites-2-1'), applications: q('filtre-applications-4-1') }
  const textes = { tous: q('tous-6-1'), sites: q('sites-2-1'), applications: q('applications-4-1') }
  const appliquer = (choix) => {
    Object.keys(pastilles).forEach((k) => {
      const p = pastilles[k]; const t = textes[k]
      if (!p || !t) return
      const actif = k === choix
      p.style.background = actif ? '#ffffff' : 'transparent'
      p.style.boxShadow = actif ? 'none' : 'inset 0 0 0 1.5px #5a4d62'
      p.style.border = '0'
      t.style.color = actif ? 'var(--neutres-encre)' : '#ffffff'
      t.toggleAttribute('data-sb-garde', actif)
      p.toggleAttribute('data-sb-garde-fond', actif)
      p.setAttribute('aria-pressed', String(actif))
    })
    PROJETS.forEach((slug) => {
      const montre = choix === 'tous' || (choix === 'sites') === SITES.includes(slug)
      ;[q('tirage-' + slug + '-1'), q('scotch-' + slug + '-1')].forEach((el) => el && el.classList.toggle('ia-masque', !montre))
    })
  }
  Object.keys(pastilles).forEach((k) => {
    const p = pastilles[k]
    if (!p) return
    p.setAttribute('role', 'button')
    p.setAttribute('tabindex', '0')
    on(p, 'click', () => appliquer(k))
    on(p, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); appliquer(k) } })
  })
  appliquer('tous')
  return () => fin.forEach((f) => f())
}

export const interactionsAccueil = (P) => avecInteractions(P, installerAccueil)
export const interactionsTravaux = (P) => avecInteractions(P, installerTravaux)

// Boutons des pages publiques (ordinateur) : tout ce qui ressemble à un bouton mène quelque part.
const CIBLES_BOUTONS = [
  [/^Demander (un|ce) devis$/, { vers: '/devis' }],
  [/^Voir mon prix$/, { vers: '/devis' }],
  [/^Calculer un prix$/, { vers: '/devis' }],
  [/^Démarrer mon projet$/, { vers: '/devis' }],
  [/^Voir l[’']audit express$/, { vers: '/audit' }],
  [/^Voir la carte complète$/, { vers: '/offres' }],
  [/^Visiter l[’']exposition/, { vers: '/travaux' }],
  [/^(Écrire|Discuter) sur WhatsApp$/, { whatsapp: true }],
]

// Menu fixe : la page est mise à l'échelle (transform), ce qui empêche position:fixed.
// On sort donc le menu dans un conteneur réellement fixe, mis à l'échelle de la même façon.
function installerMenuFixe(racine) {
  const noms = ['__icone-aira-1', '__aira-1', '__menu-1', '__bouton-demarrer-mon-projet-1']
  const els = noms.map((n) => racine.querySelector(`[class*="${n}"]`)).filter(Boolean)
  const page = racine.querySelector('[class$="__racine"]')
  const hote = document.getElementById('root')
  if (!page || !els.length || !hote) return () => {}
  const fixe = document.createElement('div')
  fixe.className = 'ia-menu-fixe'
  const interieur = document.createElement('div')
  interieur.className = 'ia-menu-fixe__interieur'
  fixe.appendChild(interieur)
  hote.appendChild(fixe)
  const origines = els.map((e) => [e, e.parentNode, e.nextSibling])
  els.forEach((e) => interieur.appendChild(e))
  // bouton lune / soleil, à droite de « Démarrer mon projet »
  const zoneTheme = document.createElement('div')
  zoneTheme.style.display = 'contents'
  interieur.appendChild(zoneTheme)
  const racineTheme = createRoot(zoneTheme)
  racineTheme.render(<BoutonTheme className="mb__theme" />)
  const maj = () => {
    const { echelle } = mesure()
    fixe.style.height = `${86 * echelle}px`
    interieur.style.transform = `scale(${echelle})`
  }
  const ombre = () => fixe.classList.toggle('ia-ombre', window.scrollY > 4)
  window.addEventListener('resize', maj)
  window.addEventListener('scroll', ombre, { passive: true })
  maj()
  ombre()
  return () => {
    window.removeEventListener('resize', maj)
    window.removeEventListener('scroll', ombre)
    ;[...origines].reverse().forEach(([e, parent, suivant]) => { if (parent && parent.isConnected) parent.insertBefore(e, suivant && suivant.parentNode === parent ? suivant : null) })
    setTimeout(() => racineTheme.unmount(), 0)
    fixe.remove()
  }
}

function installerBoutons(racine, nav) {
  const fin = [installerMenuFixe(racine)]
  const feuilles = [...racine.querySelectorAll('p, span, div')].filter((e) => e.children.length === 0 && !e.closest('a, button') )
  feuilles.forEach((e) => {
    const t = e.textContent.trim()
    const cible = CIBLES_BOUTONS.find(([re]) => re.test(t))
    if (!cible) return
    // le « bouton » est le plus proche ancêtre qui a un fond ou une bordure arrondie (sinon le texte lui-même)
    let zone = e
    for (let a = e.parentElement; a && a !== racine && zone === e; a = a.parentElement) {
      const cs = getComputedStyle(a)
      const aFond = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.boxShadow !== 'none' || parseFloat(cs.borderTopWidth) > 0
      if (a.getBoundingClientRect().width > 520) break
      if (aFond && parseFloat(cs.borderTopLeftRadius) > 0) zone = a
    }
    if (zone.closest('a, button')) return
    const { vers, whatsapp } = cible[1]
    zone.setAttribute('role', 'link')
    zone.tabIndex = 0
    zone.style.cursor = 'pointer'
    const aller = () => {
      if (whatsapp) window.open(urlWhatsApp('Bonjour, je voudrais en savoir plus sur AIRA.'), '_blank', 'noopener')
      else nav(vers)
    }
    const clic = (ev) => { ev.preventDefault(); aller() }
    const touche = (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); aller() } }
    zone.addEventListener('click', clic)
    zone.addEventListener('keydown', touche)
    fin.push(() => { zone.removeEventListener('click', clic); zone.removeEventListener('keydown', touche) })
  })
  return () => fin.forEach((f) => f())
}

export const avecBoutons = (Page) => avecInteractions(Page, installerBoutons)

// Menu blanc fixe pour les ensembles de pages (audit, devis, connexion, Mon espace) : le menu propre à chaque page est masqué
// et remplacé par le même menu que sur les pages publiques.
export function MenuFixe({ children }) {
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const racine = ref.current
    if (!racine) return undefined
    const noms = ['__icone-aira-1', '__aira-1', '__menu-1', '__bouton-demarrer-mon-projet-1']
    const els = noms.map((n) => racine.querySelector(`[class*="${n}"]`)).filter(Boolean)
    els.forEach((e) => { e.style.display = 'none' })
    return () => els.forEach((e) => { e.style.display = '' })
  }, [pathname])
  return (
    <>
      <MenuBlanc />
      <div ref={ref} style={{ display: 'contents' }}>{children}</div>
    </>
  )
}

// Bas des pages « travaux » : les deux cartes « projet précédent » et « projet suivant » mènent à l'étude voisine.
export function liensProjets(Page, precedent, suivant) {
  return avecInteractions(Page, (racine, nav) => {
    const fin = []
    ;[['PROJET PRÉCÉDENT', precedent], ['PROJET SUIVANT', suivant]].forEach(([texte, vers]) => {
      const p = [...racine.querySelectorAll('p')].find((e) => e.textContent.trim() === texte)
      const carte = p && p.parentElement
      if (!carte) return
      carte.setAttribute('role', 'link')
      carte.setAttribute('aria-label', `${texte[0] + texte.slice(1).toLowerCase()}`)
      carte.tabIndex = 0
      carte.style.cursor = 'pointer'
      const aller = (ev) => { ev.preventDefault(); nav(vers) }
      const touche = (ev) => { if (ev.key === 'Enter' || ev.key === ' ') aller(ev) }
      const entre = () => { carte.style.filter = 'brightness(1.08)' }
      const sort = () => { carte.style.filter = '' }
      carte.addEventListener('click', aller)
      carte.addEventListener('keydown', touche)
      carte.addEventListener('mouseenter', entre)
      carte.addEventListener('mouseleave', sort)
      fin.push(() => { carte.removeEventListener('click', aller); carte.removeEventListener('keydown', touche); carte.removeEventListener('mouseenter', entre); carte.removeEventListener('mouseleave', sort); carte.removeAttribute('role'); carte.style.cursor = ''; carte.style.filter = '' })
    })
    return () => fin.forEach((f) => f())
  })
}
