import { avecInteractions } from './interactions.jsx'
import { lire, ecrire } from '../stockage.js'

// « Décrivez votre projet » (ordinateur) : vraie zone de saisie, dictée vocale quand le navigateur la propose,
// « Continuer » actif seulement avec du texte, puis écran d'attente qui débouche sur la liste proposée.
const q = (r, s) => r.querySelector(s)
const ecouteur = (el, ev, fn, capture = false) => { el.addEventListener(ev, fn, capture); return () => el.removeEventListener(ev, fn, capture) }
const TEXTE_VIDE = { site: 'Que doivent pouvoir faire vos clients ?', application: 'Que doivent pouvoir faire vos utilisateurs ?' }

function installerSaisie(racine, nav, kind) {
  const fin = []
  const feuille = q(racine, '[class*="__feuille-1"]')
  const champ = feuille && q(feuille, '[class*="__champ-1"]')
  const texte = champ && q(champ, '[class*="__texte-saisie-1"]')
  if (!champ || !texte) return undefined
  const cle = 'devis.' + kind + '.description'
  const placeholder = texte.tagName === 'A' ? texte.textContent.trim() : TEXTE_VIDE[kind]
  const pastilleLien = q(champ, '[class*="__ajouter-un-lien-1"]')
  const zoneLien = pastilleLien && pastilleLien.parentElement
  const boutonRose = q(feuille, '[class*="__bouton-rose-1"]')
  const boutonTexte = boutonRose && boutonRose.firstElementChild
  const parler = q(feuille, '[class*="__parler-1"], [class*="__je-vous-ecoute-1"]')

  // vraie zone de texte, posée à la place du texte de la maquette
  const cs = getComputedStyle(texte)
  const zone = document.createElement('textarea')
  zone.setAttribute('data-sans-elargir', '')
  zone.setAttribute('aria-label', 'Décrivez votre projet')
  zone.placeholder = placeholder
  zone.value = lire(cle, '') || ''
  const bas = zoneLien ? zoneLien.offsetTop - 6 : champ.offsetHeight - 40
  Object.assign(zone.style, {
    position: 'absolute', left: texte.offsetLeft + 'px', top: texte.offsetTop + 'px',
    width: champ.offsetWidth - texte.offsetLeft * 2 + 'px', height: Math.max(40, bas - texte.offsetTop) + 'px',
    boxSizing: 'border-box', border: '0', outline: '0', background: 'transparent', resize: 'none', padding: '0', margin: '0',
    font: cs.font, lineHeight: cs.lineHeight, color: '#1c1220', cursor: 'text', zIndex: '2',
  })
  zone.className = 'ia-saisie'
  texte.style.display = 'none'
  champ.appendChild(zone)
  fin.push(() => { zone.remove(); texte.style.display = '' })

  const etat = () => {
    const pret = zone.value.trim().length > 0
    if (boutonRose) { boutonRose.style.transition = 'background .18s ease'; boutonRose.style.background = pret ? 'var(--marque-rose)' : '#eceaf1' }
    if (boutonTexte) boutonTexte.style.color = pret ? '#ffffff' : '#8f8698'
  }
  fin.push(ecouteur(zone, 'input', () => { ecrire(cle, zone.value); etat() }))
  etat()

  // « + Ajouter un lien » : prépare une ligne « Lien : » dans le texte
  if (pastilleLien) {
    zoneLien.style.cursor = 'pointer'
    fin.push(ecouteur(zoneLien, 'click', () => {
      zone.value = zone.value + (zone.value && !zone.value.endsWith('\n') ? '\n' : '') + 'Lien : '
      ecrire(cle, zone.value); etat(); zone.focus(); zone.setSelectionRange(zone.value.length, zone.value.length)
    }))
  }

  // Continuer : actif seulement avec du texte
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href$="/attente"]')
    if (!a) return
    ev.preventDefault(); ev.stopPropagation()
    if (!zone.value.trim()) { zone.focus(); return }
    ecrire(cle, zone.value)
    nav(`/devis/aide/${kind}/attente`)
  }, true))
  // les liens qui menaient à la version « saisie » de la maquette : on reste dans la zone de texte
  fin.push(ecouteur(racine, 'click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href$="/saisie"]')
    if (!a) return
    ev.preventDefault(); ev.stopPropagation()
    zone.focus()
  }, true))

  // Parler : dictée vocale quand le navigateur la propose
  if (parler) {
    const bouton = parler.closest('[class*="__bloc-9"]') || parler
    bouton.style.cursor = 'pointer'
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    const libelleInitial = parler.textContent
    let rec = null
    fin.push(ecouteur(bouton, 'click', (ev) => {
      ev.preventDefault(); ev.stopPropagation()
      if (rec) { rec.stop(); return }
      if (!SR) {
        parler.textContent = 'Dictée indisponible ici'
        setTimeout(() => { parler.textContent = libelleInitial }, 2200)
        return
      }
      rec = new SR()
      rec.lang = 'fr-FR'
      rec.interimResults = false
      parler.textContent = 'Je vous écoute…'
      rec.onresult = (e) => {
        const dit = Array.from(e.results).map((r) => r[0].transcript).join(' ')
        zone.value = (zone.value ? zone.value + ' ' : '') + dit
        ecrire(cle, zone.value); etat()
      }
      const fini = () => { rec = null; parler.textContent = libelleInitial }
      rec.onend = fini
      rec.onerror = fini
      rec.start()
    }))
    fin.push(() => { try { rec && rec.stop() } catch (e) { /* déjà arrêté */ } })
  }
  return () => fin.forEach((f) => f())
}

function installerAttente(racine, nav, kind) {
  const t = setTimeout(() => {
    // pas d'IA branchée : on propose la liste de départ de la maquette, modifiable
    ecrire('devis.' + kind + '.selection', [])
    ecrire('devis.type', kind)
    nav(`/devis/${kind}/proposition`, { replace: true })
  }, 2400)
  return () => clearTimeout(t)
}

export const aideSaisie = (Page, kind) => avecInteractions(Page, (r, nav) => installerSaisie(r, nav, kind))
export const aideAttente = (Page, kind) => avecInteractions(Page, (r, nav) => installerAttente(r, nav, kind))
