import { avecInteractions } from './interactions.jsx'
import { TAILLE_MAX, TROP_LOURD, garder, retrouver } from '../devis/pieces.js'
import { lire, ecrire } from '../stockage.js'

// « Votre produit » (audit) : appareils et tâches se cochent / décochent, la capture se choisit vraiment,
// « Continuer » vérifie le formulaire. Le dessin des cartes cochées est celui de la maquette (✓ rose + anneau rose).
const P = 'bureauauditauditproduitchoisi__'
const q = (r, s) => r.querySelector(s)
const qa = (r, s) => [...r.querySelectorAll(s)]

const APPAREILS = ['Téléphone', 'Ordinateur']
const TACHES = ['S’inscrire', 'Payer', 'Commander', 'Autre']

function installer(racine, nav, { erreur }) {
  const fin = []
  const on = (el, ev, fn, capture) => { if (!el) return; el.addEventListener(ev, fn, capture); fin.push(() => el.removeEventListener(ev, fn, capture)) }
  const cartes = (n1, n2) => [n1, n2].map((n) => q(racine, `[class*="__carte-choix-${n}"]`))
  const cartesAppareils = cartes(1, 2)
  const cartesTaches = [3, 4, 5, 6].map((n) => q(racine, `[class*="__carte-choix-${n}"]`))
  if (cartesAppareils.some((c) => !c) || cartesTaches.some((c) => !c)) return undefined

  let appareils = lire('audit.appareils', [])
  let taches = lire('audit.taches', []).slice(0, 1) // une tâche par audit
  let capture = lire('audit.capture', null)
  const champLien = q(racine, 'input[name="audit.lien"]')
  const note = q(racine, '[class*="__note-a-la-main-1"]')

  const nettoyer = (carte) => {
    qa(carte, ':scope > [class*="__anneau-"], :scope [class*="__x-"]').forEach((e) => { if (/^✓$/.test(e.textContent.trim()) || e.tagName === 'DIV') e.remove() })
  }
  const anneau = (carte, classe) => { const d = document.createElement('div'); d.className = P + classe; d.setAttribute('aria-hidden', 'true'); carte.appendChild(d) }
  const coche = (parent, classe) => { const p = document.createElement('p'); p.className = P + classe; p.textContent = '✓'; parent.appendChild(p) }

  const dessinerCartes = () => {
    ecrire('audit.appareil-choisi', appareils.length === 2 ? 'deux' : appareils[0] === 'Ordinateur' ? 'ordinateur' : appareils[0] ? 'telephone' : '')
    cartesAppareils.forEach((carte, i) => {
      nettoyer(carte)
      const actif = appareils.includes(APPAREILS[i])
      carte.setAttribute('aria-checked', String(actif))
      if (actif) { coche(carte, i === 0 ? 'x-2' : 'x-3'); anneau(carte, i === 0 ? 'anneau-1' : 'anneau-2') }
    })
    cartesTaches.forEach((carte, i) => {
      nettoyer(carte)
      const actif = taches.includes(TACHES[i])
      carte.setAttribute('aria-checked', String(actif))
      if (actif) { coche(carte.children[0], 'x-5'); anneau(carte, i % 2 === 0 ? 'anneau-3' : 'anneau-4') }
    })
  }

  const rendreInteractif = (carte, nom, liste, maj, unSeul = false) => {
    Object.assign(carte.style, { cursor: 'pointer', userSelect: 'none' })
    carte.setAttribute('role', unSeul ? 'radio' : 'checkbox')
    carte.setAttribute('tabindex', '0')
    const basculer = () => {
      const n = liste()
      maj(n.includes(nom) ? n.filter((x) => x !== nom) : unSeul ? [nom] : [...n, nom])
      dessinerCartes()
      verifier()
    }
    on(carte, 'click', (e) => { e.preventDefault(); e.stopPropagation(); basculer() }, true)
    on(carte, 'keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); basculer() } })
  }
  cartesAppareils.forEach((c, i) => rendreInteractif(c, APPAREILS[i], () => appareils, (v) => { appareils = v; ecrire('audit.appareils', v) }))
  cartesTaches.forEach((c, i) => rendreInteractif(c, TACHES[i], () => taches, (v) => { taches = v; ecrire('audit.taches', v) }, true))

  // Capture d'écran : vrai sélecteur de fichier
  const zone = q(racine, '[class*="__bloc-7"]')
  const lignes = zone ? qa(zone, 'p') : []
  const croix = lignes.find((p) => /^[+✓]$/.test(p.textContent.trim()))
  const titre = lignes.find((p) => /captures? d/i.test(p.textContent))
  const detail = zone && q(zone, '[class*="__cliquez-ici-pour-choisir-des-1"]')
  if (zone && croix && titre && detail) {
    const txtInitial = { titre: titre.textContent, detail: detail.textContent }
    const fichier = document.createElement('input')
    Object.assign(fichier, { type: 'file', accept: 'image/*' })
    fichier.setAttribute('aria-label', 'Choisir une capture d’écran')
    fichier.style.display = 'none'
    zone.appendChild(fichier)
    const dessinerCapture = () => {
      croix.textContent = capture ? '✓' : '+'
      titre.textContent = capture ? 'Capture d’écran ajoutée' : txtInitial.titre
      detail.textContent = capture ? `${capture} · cliquez pour changer` : txtInitial.detail
    }
    zone.style.cursor = 'pointer'
    zone.setAttribute('role', 'button')
    zone.setAttribute('tabindex', '0')
    on(zone, 'click', (e) => { if (e.target === fichier) return; e.preventDefault(); e.stopPropagation(); fichier.click() }, true)
    on(zone, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fichier.click() } })
    on(fichier, 'change', () => {
      const f = fichier.files && fichier.files[0]
      if (!f) return
      if (f.size > TAILLE_MAX) { fichier.value = ''; detail.textContent = TROP_LOURD; return }
      garder('audit', f)
      capture = f.name
      ecrire('audit.capture', capture)
      dessinerCapture()
      verifier()
    })
    fin.push(() => fichier.remove())
    if (capture && !retrouver('audit', capture)) { capture = ''; ecrire('audit.capture', '') }
    dessinerCapture()
  }

  // Ce qui manque : sert au bouton « Continuer » et au message de la page d'erreur
  const manque = () => {
    const lien = champLien ? champLien.value.trim() : lire('champ.audit.lien', '')
    if (!lien && !capture) return 'Ajoutez un lien ou une capture d’écran.'
    if (!appareils.length) return 'Choisissez l’appareil à tester.'
    if (!taches.length) return 'Choisissez la tâche à vérifier.'
    return ''
  }
  function verifier() { if (note) note.textContent = manque() || 'Tout est prêt, vous pouvez continuer.' }

  const continuer = q(racine, '[class*="__bloc-19"], [class*="__bloc-21"]')
  const bouton = continuer && q(continuer, '[class*="__bouton-1"]')
  if (continuer) {
    on(continuer, 'click', (e) => {
      e.preventDefault(); e.stopPropagation()
      if (erreur) return nav('/audit/produit')
      nav(manque() ? '/audit/produit/erreur' : '/audit/contact')
    }, true)
  }
  if (erreur && bouton) bouton.textContent = 'Modifier mes choix'
  if (champLien) on(champLien, 'input', verifier)


  // « Ajouter un détail (facultatif) » : une petite fenêtre avec un champ libre
  const libelle = qa(racine, 'p').find((p) => /^Ajouter un détail/.test(p.textContent.trim()))
  const ligne = libelle && libelle.parentElement
  const signe = ligne && qa(ligne, 'p').find((p) => /^[+−✓-]$/.test(p.textContent.trim()))
  if (ligne && signe) {
    const detail = () => lire('champ.audit.detail', '')
    const dessinerDetail = () => { signe.textContent = detail().trim() ? '✓' : '+' }
    const ouvrirDetail = () => {
      const fond = document.createElement('div')
      fond.setAttribute('role', 'dialog')
      fond.setAttribute('aria-modal', 'true')
      fond.setAttribute('aria-label', 'Ajouter un détail')
      Object.assign(fond.style, { position: 'fixed', inset: '0', zIndex: '2000', background: 'rgb(30 18 32 / 0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' })
      const carte = document.createElement('div')
      Object.assign(carte.style, { width: 'min(560px, 100%)', background: 'var(--neutres-surface)', borderRadius: '16px', padding: '28px', boxShadow: '0 24px 80px rgb(0 0 0 / 0.35)', fontFamily: 'var(--font-sans)', color: 'var(--neutres-encre)' })
      carte.innerHTML = '<p style="margin:0 0 4px;font-family:var(--font-serif);font-size:26px;line-height:32px">Ajouter un détail</p><p style="margin:0 0 16px;font-size:15px;line-height:20px;color:#6e6878">Facultatif.</p>'
      const zone = document.createElement('textarea')
      zone.setAttribute('data-sans-elargir', '')
      zone.setAttribute('aria-label', 'Détail facultatif')
      zone.value = detail()
      Object.assign(zone.style, { width: '100%', height: '140px', boxSizing: 'border-box', resize: 'none', padding: '14px 16px', border: '0', borderRadius: '10px', boxShadow: 'inset 0 0 0 1px #b9b4c0', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '22px', color: 'var(--neutres-encre)', outline: 'none', background: 'var(--neutres-surface)' })
      zone.addEventListener('focus', () => { zone.style.boxShadow = 'inset 0 0 0 2px var(--neutres-encre)' })
      zone.addEventListener('blur', () => { zone.style.boxShadow = 'inset 0 0 0 1px #b9b4c0' })
      const rangee = document.createElement('div')
      Object.assign(rangee.style, { display: 'flex', gap: '12px', marginTop: '18px', justifyContent: 'flex-end' })
      const bouton = (texte, rose) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = texte
        Object.assign(b.style, { height: '48px', padding: '0 24px', borderRadius: '999px', border: '0', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: '600', background: rose ? 'var(--marque-rose)' : 'transparent', color: rose ? '#fff' : 'var(--neutres-encre)', boxShadow: rose ? 'none' : 'inset 0 0 0 1.5px var(--neutres-encre)' })
        return b
      }
      const annuler = bouton('Annuler', false)
      const enregistrer = bouton('Enregistrer', true)
      rangee.append(annuler, enregistrer)
      carte.append(zone, rangee)
      fond.appendChild(carte)
      document.body.appendChild(fond)
      const fermer = () => { document.removeEventListener('keydown', touche); fond.remove(); ligne.focus() }
      const touche = (e) => { if (e.key === 'Escape') fermer() }
      document.addEventListener('keydown', touche)
      fond.addEventListener('mousedown', (e) => { if (e.target === fond) fermer() })
      annuler.addEventListener('click', fermer)
      enregistrer.addEventListener('click', () => { ecrire('champ.audit.detail', zone.value); dessinerDetail(); fermer() })
      zone.focus()
      zone.setSelectionRange(zone.value.length, zone.value.length)
    }
    ligne.style.cursor = 'pointer'
    ligne.setAttribute('role', 'button')
    ligne.setAttribute('tabindex', '0')
    on(ligne, 'click', (e) => { e.preventDefault(); e.stopPropagation(); ouvrirDetail() }, true)
    on(ligne, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrirDetail() } })
    fin.push(() => document.querySelectorAll('[role=dialog][aria-label="Ajouter un détail"]').forEach((d) => d.remove()))
    dessinerDetail()
  }

  dessinerCartes()
  if (erreur) verifier()
  return () => fin.forEach((f) => f())
}

export const produitAudit = (Page, erreur = false) => avecInteractions(Page, (r, nav) => installer(r, nav, { erreur }))
