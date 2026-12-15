import { avecInteractions } from './interactions.jsx'
import { lire, ecrire } from '../stockage.js'

// « Composez votre site / application » : les cartes se cochent et se décochent, le devis se recalcule.
// Le dessin est celui de la maquette (carte cochée : bordure sombre, ✓ rose, anneau rose ; carte non cochée : bordure grise, +).
const fcfa = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const plur = (n, mot) => (n > 1 ? mot + 's' : mot)
const VERSIONS = { Mobile: 'mobile', Ordinateur: 'ordinateur', 'Les deux': 'deux' }
const TEXTE_VERSION = { mobile: 'version mobile', ordinateur: 'version ordinateur', deux: 'versions mobile et ordinateur' }

const q = (r, s) => r.querySelector(s)
const qa = (r, s) => [...r.querySelectorAll(s)]

function anneau(carte, hauteur) {
  let a = q(carte, ':scope > .ia-anneau')
  if (!a) {
    a = document.createElement('div')
    a.className = 'ia-anneau'
    Object.assign(a.style, { position: 'absolute', left: '-6px', top: '-6px', borderRadius: '18px', boxShadow: 'inset 0 0 0 3px #d81e5b', pointerEvents: 'none' })
    carte.appendChild(a)
  }
  a.style.width = carte.offsetWidth + 12 + 'px'
  a.style.height = hauteur + 12 + 'px'
  return a
}

function installer(racine, nav, { kind, vide, passif = false }) {
  const feuille = q(racine, '[class*="__feuille-1"]')
  const premiere = feuille && q(feuille, '[class*="__carte-choix-1"]')
  const liste = premiere && premiere.parentElement
  if (!liste) return undefined
  const fin = []
  const on = (el, ev, fn) => { el.addEventListener(ev, fn); fin.push(() => el.removeEventListener(ev, fn)) }
  feuille.style.userSelect = 'none'

  // Cartes de pages / écrans
  const cartes = [...liste.children].map((el) => {
    const bloc = el.children[0]
    const [nomEl, xEl] = qa(bloc, 'p')
    const prixEl = [...el.children].find((c) => c.tagName === 'P')
    const dejaCoche = xEl.textContent.trim() === '✓'
    return { el, bloc, nomEl, nom: nomEl.textContent.trim(), xEl, prixEl, prix: parseInt(prixEl.textContent.replace(/\D/g, ''), 10), dejaCoche }
  })
  const proto = cartes.map((c) => q(c.bloc, ':scope > img')).find(Boolean)
  const parDefaut = cartes.filter((c) => c.dejaCoche).map((c) => c.nom)
  const cle = 'devis.' + kind + '.selection'
  let selection = lire(cle, null)
  if (!Array.isArray(selection) || (!vide && !selection.length)) selection = vide ? [] : parDefaut
  let version = lire('devis.version', 'mobile')
  const cleExtras = 'devis.' + kind + '.extras'
  let extras = lire(cleExtras, [])
  if (!Array.isArray(extras)) extras = []
  const optionsDevis = () => lire('devis.options', { tests: false, recherche: false }) || {}

  // Cartes de version (site)
  const versions = qa(feuille, 'p')
    .filter((p) => VERSIONS[p.textContent.trim()] && p.parentElement.className.includes('carte-choix'))
    .map((p) => ({ el: p.parentElement, valeur: VERSIONS[p.textContent.trim()] }))

  // Ticket
  const resume = q(racine, '[class*="__ticket-1"] p[class*="version-mobile"], [class*="__ticket-1"] p[class*="-pages-"], [class*="__ticket-1"] p[class*="-ecrans-"]')
    || qa(racine, '[class*="__ticket-1"] p').find((p) => /version/.test(p.textContent))
  const prixTicket = qa(racine, '[class*="__ticket-1"] p').find((p) => /^\d[\d ]*$/.test(p.textContent.trim()))
  const anneauPrix = q(racine, '[class*="__ticket-1"] [class*="__anneau-6"]')
  const lienContinuer = q(racine, '[class*="__ticket-1"] a[href$="/devis/coordonnees"]')
  const boutonRose = lienContinuer && q(lienContinuer, '[class*="bouton-rose"]')
  const boutonTexte = boutonRose && boutonRose.firstElementChild
  const verifier = q(racine, '[class*="__ticket-1"] a[href$="/devis/verification"]')
  const unite = kind === 'site' ? 'page' : 'écran'

  function appliquerCarte(c, coche) {
    const { el, bloc, nomEl, xEl, prixEl } = c
    qa(el, ':scope > [class*="__anneau-"]').forEach((a) => { a.style.display = 'none' })
    el.style.cursor = 'pointer'
    if (kind === 'application') {
      // cartes d'écran : plus étroites (124 px) ; nom plus petit, ✓ / + sur la ligne du prix pour ne jamais toucher le texte
      el.style.height = '96px'
      el.style.boxShadow = 'inset 0 0 0 1px ' + (coche ? '#1c1220' : '#b9b4c0')
      Object.assign(bloc.style, { left: '14px', top: '14px', width: '98px', height: '24px' })
      Object.assign(nomEl.style, { fontSize: '15px', width: 'auto', whiteSpace: 'nowrap', top: '1px' })
      Object.assign(prixEl.style, { left: '14px', top: '56px' })
      if (xEl.parentElement !== el) el.appendChild(xEl)
      xEl.textContent = coche ? '✓' : '+'
      Object.assign(xEl.style, { position: 'absolute', left: '99px', top: '54px', width: '18px', fontSize: '18px', fontWeight: coche ? '700' : '400', lineHeight: '20px', textAlign: 'center', color: coche ? '#d81e5b' : '#1c1220' })
      const imgApp = q(bloc, ':scope > img')
      if (imgApp) imgApp.style.display = 'none'
      const anneauApp = anneau(el, 96)
      anneauApp.style.display = coche ? '' : 'none'
      return
    }
    el.style.height = coche ? '91px' : '95px'
    el.style.boxShadow = 'inset 0 0 0 1px ' + (coche ? '#1c1220' : '#b9b4c0')
    prixEl.style.top = coche ? '51px' : '55px'
    bloc.style.height = coche ? '24px' : '28px'
    xEl.textContent = coche ? '✓' : '+'
    Object.assign(xEl.style, coche
      ? { left: '111px', top: '0px', width: '17px', fontSize: '20px', fontWeight: '700', lineHeight: '24px', color: '#d81e5b' }
      : { left: '116.7px', top: '4.1px', width: '9px', fontSize: '16px', fontWeight: '400', lineHeight: '28px', color: '#1c1220' })
    nomEl.style.fontSize = nomEl.scrollWidth > 108 ? '16px' : ''
    let img = q(bloc, ':scope > img')
    if (!img && proto) { img = proto.cloneNode(true); bloc.insertBefore(img, xEl) }
    if (img) img.style.display = coche ? 'none' : ''
    const a = anneau(el, coche ? 91 : 95)
    a.style.display = coche ? '' : 'none'
  }

  function appliquerVersion() {
    versions.forEach((v) => {
      const coche = v.valeur === version
      qa(v.el, ':scope > [class*="__anneau-"]').forEach((a) => { a.style.display = 'none' })
      v.el.style.cursor = 'pointer'
      v.el.style.boxShadow = 'inset 0 0 0 1px ' + (coche ? '#1c1220' : '#b9b4c0')
      const a = anneau(v.el, v.el.offsetHeight || 50)
      a.style.display = coche ? '' : 'none'
    })
  }

  function maj() {
    const choisies = cartes.filter((c) => selection.includes(c.nom))
    cartes.forEach((c) => appliquerCarte(c, selection.includes(c.nom)))
    appliquerVersion()
    const n = choisies.length
    const facteur = kind === 'site' && version === 'deux' ? 2 : 1
    const opt = optionsDevis()
    const total = choisies.reduce((s, c) => s + c.prix, 0) * facteur + (n && opt.tests ? 160000 : 0)
    const cats = { simple: 0, standard: 0, complexe: 0 }
    choisies.forEach((c) => { if (c.prix === 25000) cats.simple++; else if (c.prix === 50000) cats.standard++; else cats.complexe++ })
    const parts = []
    if (cats.simple) parts.push(`${cats.simple} ${plur(cats.simple, 'simple')}`)
    if (cats.standard) parts.push(`${cats.standard} ${plur(cats.standard, 'standard')}`)
    if (cats.complexe) parts.push(`${cats.complexe} ${plur(cats.complexe, 'complexe')}`)
    const vTxt = kind === 'site' ? TEXTE_VERSION[version] : 'version mobile'
    const ligne1 = n ? `${n} ${plur(n, unite)} · ${vTxt}` : `0 ${unite}`
    const ligne2 = n ? parts.join(' · ') : `Cliquez sur les ${unite === 'page' ? 'pages dont vous avez' : 'écrans dont vous avez'} besoin.`
    const aChiffrer = extras.length ? `${extras.length} ${plur(extras.length, unite)} à chiffrer` : ''
    const ligne3 = n ? [aChiffrer, opt.tests ? 'tests' : '', opt.recherche ? 'recherche' : ''].filter(Boolean).join(' · ') : ''
    if (resume) {
      resume.textContent = ligne1; resume.appendChild(document.createElement('br')); resume.appendChild(document.createTextNode(ligne2))
      if (ligne3) { resume.appendChild(document.createElement('br')); resume.appendChild(document.createTextNode(ligne3)) }
      // une ligne de plus : le prix et ce qui suit descendent d'autant
      const decalage = ligne3 ? '0 20px' : ''
      ;[...resume.parentElement.children].forEach((s) => { if (s !== resume) s.style.translate = decalage })
    }
    afficherExtras()
    if (prixTicket) prixTicket.textContent = fcfa(total)
    if (anneauPrix) anneauPrix.style.display = n ? '' : 'none'
    if (verifier) verifier.style.display = n ? '' : 'none'
    if (boutonRose) boutonRose.style.background = n ? '' : '#eceaf1'
    if (boutonTexte) boutonTexte.style.color = n ? '' : '#8f8698'
    if (lienContinuer) lienContinuer.style.pointerEvents = n ? '' : 'none'
    if (passif) return
    ecrire(cle, selection)
    ecrire('devis.type', kind)
    ecrire('devis.total', fcfa(total))
    ecrire('devis.resume', [ligne1, ligne2, ligne3].filter(Boolean))
  }

  // Pages / écrans ajoutés à la main : pastilles sous « + Une autre page », prix fixé dans le devis.
  let conteneurExtras = null
  function afficherExtras() {
    const lien = q(racine, '[class*="__une-autre-page-1"], [class*="__un-autre-ecran-1"]')
    if (!lien) return
    if (!conteneurExtras) {
      conteneurExtras = document.createElement('div')
      conteneurExtras.className = 'ia-extras'
      lien.parentElement.appendChild(conteneurExtras)
      fin.push(() => { conteneurExtras.remove(); qa(feuille, '[data-ia-pousse="1"]').forEach((s) => { s.style.translate = ''; s.dataset.iaPousse = '0' }) })
    }
    conteneurExtras.style.left = lien.offsetLeft + 'px'
    conteneurExtras.style.top = lien.offsetTop + lien.offsetHeight + 6 + 'px'
    conteneurExtras.textContent = ''
    // la place des pastilles : tout ce qui est sous « + Une autre page » descend de 30 px
    const bas = lien.getBoundingClientRect().bottom
    for (let a = lien; a && a !== feuille; a = a.parentElement) {
      ;[...(a.parentElement ? a.parentElement.children : [])].forEach((s) => {
        if (s === a || s === conteneurExtras || s.contains(lien) || s.classList.contains('ia-extras')) return
        const dejaPousse = s.dataset.iaPousse === '1'
        const dessous = s.getBoundingClientRect().top - (dejaPousse ? 30 : 0) > bas - 2
        if (dessous && extras.length && !dejaPousse) { s.style.translate = '0 30px'; s.dataset.iaPousse = '1' }
        if (dejaPousse && !extras.length) { s.style.translate = ''; s.dataset.iaPousse = '0' }
      })
    }
    extras.slice(0, 3).forEach((nom) => {
      const pastille = document.createElement(passif ? 'span' : 'button')
      pastille.className = 'ia-extra'
      const t = document.createElement('span')
      t.textContent = nom.length > 16 ? nom.slice(0, 15) + '…' : nom
      const note = document.createElement('small')
      note.textContent = 'à chiffrer'
      pastille.append(t, note)
      if (!passif) {
        pastille.type = 'button'
        pastille.title = 'Retirer « ' + nom + ' »'
        pastille.setAttribute('aria-label', 'Retirer ' + nom)
        const x = document.createElement('b')
        x.textContent = '×'
        pastille.append(x)
        pastille.addEventListener('click', (ev) => {
          ev.preventDefault(); ev.stopPropagation()
          extras = extras.filter((e) => e !== nom)
          ecrire(cleExtras, extras)
          maj()
        })
      }
      conteneurExtras.append(pastille)
    })
    if (extras.length > 3) {
      const plus = document.createElement('span')
      plus.className = 'ia-extra ia-extra--plus'
      plus.textContent = '+' + (extras.length - 3)
      conteneurExtras.append(plus)
    }
  }

  if (passif) on(window, 'devis-maj', () => maj())
  if (!passif) {
    cartes.forEach((c) => on(c.el, 'click', () => {
      selection = selection.includes(c.nom) ? selection.filter((x) => x !== c.nom) : [...selection, c.nom]
      maj()
    }))
    versions.forEach((v) => on(v.el, 'click', () => { version = v.valeur; ecrire('devis.version', version); maj() }))
  }
  maj()
  return () => fin.forEach((f) => f())
}

export const composeur = (Page, kind, vide = false) => avecInteractions(Page, (r, nav) => installer(r, nav, { kind, vide }))

// Fenêtres du devis (options, calcul, coordonnées…) : la page composée reste visible derrière ; elle reflète les vrais choix, sans réagir aux clics.
export const refletDevis = (Page) => avecInteractions(Page, (r, nav) => {
  const kind = lire('devis.type', 'site')
  if (kind !== 'site') return reflet(r)
  return installer(r, nav, { kind: 'site', vide: false, passif: true })
})

// Application : les cartes de la maquette sont celles du site ; on ne reflète que le ticket (total et résumé enregistrés).
function reflet(racine) {
  const ticket = q(racine, '[class*="__ticket-1"]')
  if (!ticket) return undefined
  const prix = qa(ticket, 'p').find((p) => /^\d[\d ]*$/.test(p.textContent.trim()))
  const lignes = qa(ticket, 'p').find((p) => /version/.test(p.textContent))
  const maj = () => {
    const total = lire('devis.total', null)
    const resume = lire('devis.resume', null)
    if (prix && total) prix.textContent = total
    if (lignes && Array.isArray(resume) && resume.length) {
      lignes.textContent = resume[0]
      resume.slice(1).forEach((l) => { lignes.appendChild(document.createElement('br')); lignes.appendChild(document.createTextNode(l)) })
    }
  }
  maj()
  window.addEventListener('devis-maj', maj)
  return () => window.removeEventListener('devis-maj', maj)
}
