import { demanderCode, verifierCode } from '../devis/compte.js'
import { sansBase } from '../base.js'
import { avecInteractions } from './interactions.jsx'
import { lire, ecrire } from '../stockage.js'
import { envoyer } from '../devis/envoyer.js'

// Mon espace (ordinateur) : connexion réelle (saisie, code, session) et envois qui exigent une saisie.
const q = (r, s) => r.querySelector(s)
const qa = (r, s) => [...r.querySelectorAll(s)]
const ecouteur = (el, ev, fn, capture = false) => { el.addEventListener(ev, fn, capture); return () => el.removeEventListener(ev, fn, capture) }
const chiffres = (v) => String(v || '').replace(/\D/g, '')
const telOk = (v) => chiffres(v).length >= 9
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())
const texteOk = (v) => String(v || '').trim().length > 0

function messageErreur(champ, texte) {
  let m = champ.parentElement.querySelector('.ia-erreur')
  if (!m) {
    m = document.createElement('p')
    m.className = 'ia-erreur'
    m.setAttribute('role', 'alert')
    champ.parentElement.appendChild(m)
  }
  m.textContent = texte
  m.style.top = champ.offsetTop + champ.offsetHeight + 6 + 'px'
  m.style.left = champ.offsetLeft + 'px'
  champ.style.boxShadow = '0 0 0 2px #d81e5b'
  return m
}
function effacerErreur(champ) {
  const m = champ.parentElement && champ.parentElement.querySelector('.ia-erreur')
  if (m) m.remove()
  champ.style.boxShadow = ''
}

// ---------- Connexion : saisie du numéro ou de l'e-mail ----------
function installerSaisie(racine, nav, canal) {
  const fin = []
  const champ = q(racine, 'input')
  if (!champ) return undefined
  const valide = canal === 'email' ? emailOk : telOk
  const message = canal === 'email' ? 'Entrez une adresse e-mail valide, par exemple nom@exemple.com.' : 'Entrez un numéro à 9 chiffres, par exemple 77 000 00 00.'
  // le choix « E-mail » de la page WhatsApp n'était pas cliquable
  if (canal === 'whatsapp') {
    const e = q(racine, '[class*="__e-mail-1"]')
    if (e) {
      e.style.cursor = 'pointer'
      fin.push(ecouteur(e, 'click', () => nav('/connexion/email')))
    }
  }
  // contact déjà donné à l'envoi de la demande : on ne le redemande pas
  const recu = window.history.state?.usr
  if (!champ.value && recu?.valeur && recu.canal === canal) champ.value = recu.valeur
  fin.push(ecouteur(champ, 'input', () => effacerErreur(champ)))
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href$="/connexion/code"]')
    if (!a) return
    ev.preventDefault(); ev.stopPropagation()
    if (!valide(champ.value)) { messageErreur(champ, message); champ.focus(); return }
    if (canal !== 'email' || a.dataset.envoi) return
    a.dataset.envoi = '1'
    demanderCode(champ.value).then((probleme) => {
      delete a.dataset.envoi
      if (probleme) { messageErreur(champ, probleme); return }
      ecrire('connexion.contact', { canal, valeur: champ.value.trim() })
      nav('/connexion/code')
    })
  }, true))
  return () => fin.forEach((f) => f())
}

// ---------- Connexion : saisie du code à 6 chiffres ----------
function masque(contact) {
  if (!contact || !contact.valeur) return null
  if (contact.canal === 'email') {
    const [nom, domaine] = contact.valeur.split('@')
    return (nom || '').slice(0, 1) + '•••@' + (domaine || '')
  }
  const d = chiffres(contact.valeur)
  return d.slice(0, 2) + ' ••• •• ' + d.slice(-2)
}

function installerCode(racine, nav, mode = 'connexion') {
  const fin = []
  const cases = qa(racine, 'div').filter((c) => c.children.length === 1 && c.firstElementChild.tagName === 'P' && c.firstElementChild.textContent.trim() === '•')
  if (cases.length !== 6) return undefined
  const rangee = cases[0].parentElement
  const contact = lire('connexion.contact', null)
  const m = masque(contact)
  if (m && mode === 'devis') {
    const t = q(racine, '[class*="__envoye-sur-whatsapp-au-77-67-1"]')
    if (t) t.textContent = t.textContent.replace(/Envoyé sur WhatsApp au 77 ••• •• 67/, (contact.canal === 'email' ? 'Envoyé par e-mail à ' : 'Envoyé sur WhatsApp au ') + m)
  } else if (m) {
    const lib = q(racine, '[class*="__envoye-sur-whatsapp-au-1"]')
    const num = q(racine, '[class*="__77-67-1"]')
    if (lib) lib.textContent = contact.canal === 'email' ? 'Envoyé par e-mail à' : 'Envoyé sur WhatsApp au'
    if (num) num.textContent = m
  }
  const g = Math.min(...cases.map((c) => c.offsetLeft))
  const d = Math.max(...cases.map((c) => c.offsetLeft + c.offsetWidth))
  const saisie = document.createElement('input')
  saisie.setAttribute('aria-label', 'Code à 6 chiffres')
  saisie.inputMode = 'numeric'
  saisie.autocomplete = 'one-time-code'
  saisie.maxLength = 6
  Object.assign(saisie.style, {
    position: 'absolute', left: g + 'px', top: cases[0].offsetTop + 'px', width: d - g + 'px', height: cases[0].offsetHeight + 'px',
    opacity: '0', cursor: 'text', zIndex: '3', border: '0', background: 'transparent', font: 'inherit',
  })
  saisie.setAttribute('data-sans-elargir', '')
  rangee.appendChild(saisie)
  fin.push(() => saisie.remove())
  const rendre = () => {
    const v = chiffres(saisie.value).slice(0, 6)
    cases.forEach((c, i) => {
      const p = c.querySelector('p')
      p.textContent = v[i] || '•'
      p.style.opacity = v[i] ? '1' : ''
      c.style.boxShadow = document.activeElement === saisie && i === Math.min(v.length, 5) ? '0 0 0 2px #d81e5b' : ''
    })
  }
  fin.push(ecouteur(saisie, 'input', () => { effacerErreur(saisie); saisie.value = chiffres(saisie.value).slice(0, 6); rendre() }))
  fin.push(ecouteur(saisie, 'focus', rendre))
  fin.push(ecouteur(saisie, 'blur', rendre))
  fin.push(ecouteur(saisie, 'keydown', (ev) => { if (ev.key === 'Enter') entrer() }))
  const entrer = () => {
    const v = chiffres(saisie.value)
    if (mode === 'devis') {
      if (v.length === 6 && v !== '000000') { ecrire('etat', 'acompte'); nav('/mon-espace/devis/accepte') }
      else { const m = messageErreur(saisie, 'Code incorrect. Réessayez ou demandez un nouveau code.'); m.style.top = cases[0].offsetTop - 22 + 'px'; saisie.focus() }
      return
    }
    if (!contact?.valeur) { nav('/connexion/email'); return }
    if (v.length !== 6 || saisie.disabled) return
    saisie.disabled = true
    verifierCode(contact.valeur, v).then((ok) => {
      saisie.disabled = false
      if (ok) nav('/mon-espace')
      else if (sansBase(location.pathname) === '/connexion/code-incorrect') { saisie.value = ''; rendre(); saisie.focus() }
      else nav('/connexion/code-incorrect')
    })
  }
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]')
    if (!a || a.closest('.mb')) return
    if (mode === 'connexion' && a.getAttribute('href').endsWith('/connexion/code-renvoye') && contact?.valeur) demanderCode(contact.valeur)
    if (!(mode === 'devis' ? /Accepter le devis/ : /Entrer/).test(a.textContent)) return
    ev.preventDefault(); ev.stopPropagation()
    entrer()
  }, true))
  fin.push(ecouteur(rangee, 'click', () => saisie.focus()))
  // le code erroné : on repart d'un champ vide, prêt à saisir
  setTimeout(() => saisie.focus(), 50)
  rendre()
  return () => fin.forEach((f) => f())
}

// ---------- Envois qui exigent une saisie ----------
// bouton : texte du bouton d'envoi ; type : ce qui est consigné dans les demandes ; valide : règle du champ
function installerExigence(racine, nav, { bouton, type, valide = texteOk, message = 'Écrivez quelques mots avant d’envoyer.' }) {
  const fin = []
  const champ = q(racine, 'input, textarea')
  if (!champ) return undefined
  const liens = qa(racine, 'a[href]').filter((a) => !a.closest('.mb') && bouton.test(a.textContent))
  if (!liens.length) return undefined
  const lien = liens[0]
  const cible = sansBase(lien.getAttribute('href'))
  const etat = () => {
    const pret = valide(champ.value)
    liens.forEach((a) => { a.style.opacity = pret ? '' : '.55'; a.style.transition = 'opacity .18s ease' })
  }
  fin.push(ecouteur(champ, 'input', () => { effacerErreur(champ); etat() }))
  etat()
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a')
    if (!a || !liens.includes(a)) return
    ev.preventDefault(); ev.stopPropagation()
    if (!valide(champ.value)) { messageErreur(champ, message); champ.focus(); return }
    envoyer(type, { texte: champ.value.trim(), page: sansBase(location.pathname) }).then((parti) => { if (parti) nav(cible) })
  }, true))
  return () => fin.forEach((f) => f())
}

// ---------- Carte « Documents » de l'accueil : les lignes s'ouvrent ----------
function installerLignesDocuments(racine, nav) {
  const fin = []
  const marques = qa(racine, 'p, span').filter((e) => e.children.length === 0 && /^(PDF|FIGMA)$/.test(e.textContent.trim()))
  marques.forEach((marque) => {
    const ligne = marque.parentElement
    const titre = (ligne.textContent || '').replace(/PDF|FIGMA/g, '').trim()
    let action = null
    if (marque.textContent.trim() === 'FIGMA' && /^Maquettes/.test(titre)) action = () => nav('/mon-espace/prototype')
    else if (/^Devis accepté/.test(titre)) action = () => { const a = document.createElement('a'); a.href = `${import.meta.env.BASE_URL}pdf/devis-application.pdf`; a.download = ''; document.body.appendChild(a); a.click(); a.remove() }
    if (!action) return
    ligne.style.cursor = 'pointer'
    ligne.setAttribute('role', 'link')
    ligne.tabIndex = 0
    fin.push(ecouteur(ligne, 'click', action))
    fin.push(ecouteur(ligne, 'keydown', (ev) => { if (ev.key === 'Enter') action() }))
  })
  return () => fin.forEach((f) => f())
}

export const lignesDocuments = (Page) => avecInteractions(Page, installerLignesDocuments)
export const connexionSaisie = (Page, canal) => avecInteractions(Page, (r, nav) => installerSaisie(r, nav, canal))
export const connexionCode = (Page) => avecInteractions(Page, installerCode)
export const codeDevis = (Page) => avecInteractions(Page, (r, nav) => installerCode(r, nav, 'devis'))
export const exiger = (Page, options) => avecInteractions(Page, (r, nav) => installerExigence(r, nav, options))
export { telOk, emailOk, texteOk }
