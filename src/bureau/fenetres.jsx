import { sansBase } from '../base.js'
import { avecInteractions } from './interactions.jsx'
import { refletDevis } from './composeur.jsx'
import { lire, ecrire, valide } from '../stockage.js'
import { envoyerDemande } from '../devis/envoi.js'

// Fenêtres du devis sur ordinateur (options, calcul, ajouter une page, coordonnées, devis validé).
// La page composée reste visible derrière (refletDevis) ; ici : comportement propre à chaque fenêtre.
const ecouteur = (el, ev, fn, capture = false) => { el.addEventListener(ev, fn, capture); return () => el.removeEventListener(ev, fn, capture) }
const q = (r, s) => r.querySelector(s)
const qa = (r, s) => [...r.querySelectorAll(s)]
const kindActuel = () => (lire('devis.type', 'site') === 'application' ? 'application' : 'site')
const TESTS = 160000
const fcfa = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const versApplication = (href) => href
  .replace('/devis/site/', '/devis/application/')
  .replace('/devis/aide/site', '/devis/aide/application')

// Parcours « application » : les liens de retour prévus pour le site mènent à l'écran de l'application.
function installerRetour(racine, nav, fin) {
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]')
    if (!a || kindActuel() !== 'application') return
    const h = sansBase(a.getAttribute('href'))
    if (!h.startsWith('/devis/site/') && h !== '/devis/aide/site') return
    ev.preventDefault(); ev.stopPropagation()
    nav(versApplication(h))
  }, true))
}

function installerOptions(racine, nav, fin) {
  const ticket = q(racine, '[class*="__ticket-2"]')
  if (!ticket) return
  const pistes = qa(ticket, 'img').map((i) => i.parentElement).filter((p) => getComputedStyle(p).borderTopLeftRadius !== '0px' && p.children.length === 1)
  const cles = ['tests', 'recherche']
  let options = { tests: false, recherche: false, ...(lire('devis.options', {}) || {}) }
  const cartes = pistes.map((piste, i) => ({ piste, carte: piste.parentElement, bille: piste.firstElementChild, cle: cles[i] }))
  const appliquer = () => cartes.forEach(({ piste, carte, bille, cle }) => {
    const on = !!options[cle]
    piste.style.background = on ? 'var(--marque-rose)' : ''
    piste.style.transition = 'background .18s'
    bille.style.transition = 'left .18s'
    bille.style.left = on ? '25px' : ''
    carte.setAttribute('aria-checked', String(on))
  })
  cartes.forEach(({ carte, cle }) => {
    carte.setAttribute('role', 'switch')
    carte.tabIndex = 0
    carte.style.cursor = 'pointer'
    const basculer = () => {
      const avant = !!options.tests
      options = { ...options, [cle]: !options[cle] }
      ecrire('devis.options', options)
      if (cle === 'tests') {
        const total = parseInt(String(lire('devis.total', '0')).replace(/\D/g, ''), 10) || 0
        if (total) ecrire('devis.total', fcfa(Math.max(0, total + (options.tests ? TESTS : 0) - (avant ? TESTS : 0))))
      }
      appliquer()
      window.dispatchEvent(new Event('devis-maj'))
    }
    fin.push(ecouteur(carte, 'click', basculer))
    fin.push(ecouteur(carte, 'keydown', (ev) => { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); basculer() } }))
  })
  appliquer()
}

function installerAutre(racine, nav, fin) {
  const ticket = q(racine, '[class*="__ticket-2"]')
  const champ = ticket && q(ticket, 'input')
  const lien = ticket && qa(ticket, 'a').find((a) => /Ajouter à ma demande/.test(a.textContent))
  if (!champ || !lien) return
  const kind = kindActuel()
  const bouton = qa(lien, 'a')[0] || lien
  const texte = bouton.firstElementChild
  const etat = () => {
    const pret = champ.value.trim().length > 0
    bouton.style.transition = 'background .18s ease, color .18s ease'
    bouton.style.background = pret ? 'var(--marque-rose)' : '#eceaf1'
    if (texte) texte.style.color = pret ? '#ffffff' : '#8f8698'
    champ.style.boxShadow = ''
  }
  fin.push(ecouteur(champ, 'input', etat))
  etat()
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a')
    if (a !== lien && a !== bouton) return
    ev.preventDefault(); ev.stopPropagation()
    const nom = champ.value.trim()
    if (!nom) { champ.focus(); return }
    const cle = 'devis.' + kind + '.extras'
    const liste = lire(cle, []) || []
    if (!liste.includes(nom)) ecrire(cle, [...liste, nom])
    ecrire('champ.devis.autrepage', '')
    ecrire('champ.devis.autreecran', '')
    nav(`/devis/${kind}/proposition`)
  }, true))
}

function installerCoordonnees(racine, nav, fin) {
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]')
    if (!a) return
    const h = sansBase(a.getAttribute('href'))
    if (h !== '/devis/valide' && h !== '/devis/valide/email') return
    const email = h.endsWith('/email')
    if (valide('devis.prenom', 'text') && valide(email ? 'devis.email' : 'devis.tel', email ? 'email' : 'phone')) return
    ev.preventDefault(); ev.stopPropagation()
    nav('/devis/coordonnees/erreur')
  }, true))
}

function installerValide(racine, nav, fin, email) {
  const valeur = email ? lire('champ.devis.email', '') : lire('champ.devis.tel', '')
  const cible = qa(q(racine, '[class*="__ticket-2"]') || racine, 'p').find((p) => /^[\d ]{6,}$/.test(p.textContent.trim()) || /@/.test(p.textContent))
  if (cible && valeur) cible.textContent = valeur
  const prenom = lire('champ.devis.prenom', '')
  const kind = kindActuel()
  const resume = lire('devis.resume', [])
  const total = lire('devis.total', '')
  const signature = [prenom, valeur, total, (resume || []).join('|')].join('#')
  if (lire('devis.envoi', '') !== signature && prenom && valeur) {
    ecrire('devis.envoi', signature)
    envoyerDemande('devis', {
      genre: kind,
      resume: (resume || []).filter(Boolean).join(' | '),
      total,
      description: lire('devis.' + kind + '.description', ''),
      options: lire('devis.options', {}),
      contact: { prenom, canal: email ? 'email' : 'whatsapp', numero: email ? '' : valeur, email: email ? valeur : '' },
    })
  }
}

export const fenetre = (Page, role) => refletDevis(avecInteractions(Page, (racine, nav) => {
  const fin = []
  installerRetour(racine, nav, fin)
  if (role === 'options') installerOptions(racine, nav, fin)
  if (role === 'autre') installerAutre(racine, nav, fin)
  if (role === 'coordonnees') installerCoordonnees(racine, nav, fin)
  if (role === 'valide') installerValide(racine, nav, fin, false)
  if (role === 'valide-email') installerValide(racine, nav, fin, true)
  return () => fin.forEach((f) => f())
}))
