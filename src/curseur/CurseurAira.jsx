import { useEffect, useRef } from 'react'
import './CurseurAira.css'

// Curseur AIRA : un anneau fin en encre qui suit la souris.
// - sur ce qui se clique : il grossit et se teinte légèrement ;
// - sur des lettres ou un champ : il s'efface et laisse la barre de texte ;
// - sur un écran de projet : il devient une loupe qui s'ouvre comme une paupière et grossit l'écran.
// Seulement avec une vraie souris, jamais au tactile, et pas si l'utilisateur a demandé moins d'animations.
const CLIQUABLE = 'a,button,[role="button"],[role="link"],summary,label,select,[tabindex]:not([tabindex="-1"]),[class*="loupe"]'
const SAISIE = 'input,textarea,select,[contenteditable="true"]'
// les vraies captures de projets (photos d'écrans), pas les dessins vectoriels comme les écrans griffonnés du constat
const ECRAN = 'img[class*="__ecran-"]:not([class*="griffonne"]):not([src$=".svg"]),.preuve__visuel img'
const ZOOM = 2.2
const RAYON = 59

// l'élément est-il posé sur un fond sombre ? (pour garder l'anneau visible partout)
function surFonce(el) {
  for (let x = el; x && x.nodeType === 1; x = x.parentElement) {
    const m = getComputedStyle(x).backgroundColor.match(/[\d.]+/g)
    if (!m) continue
    const [r, g, b, a = 1] = m.map(Number)
    if (a < 0.5) continue
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110
  }
  return document.documentElement.dataset.theme === 'dark'
}

// la souris est-elle vraiment sur une lettre (et pas dans le vide d'un paragraphe) ?
function surLettre(x, y) {
  const r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null
  if (!r || r.startContainer.nodeType !== 3) return false
  const n = r.startContainer
  if (!n.textContent.trim()) return false
  const t = n.parentElement
  if (!t || t.closest(CLIQUABLE) || getComputedStyle(t).userSelect === 'none') return false
  const o = r.startOffset
  for (const i of [o, o - 1]) {
    if (i < 0 || i >= n.length) continue
    const c = document.createRange()
    c.setStart(n, i)
    c.setEnd(n, i + 1)
    const q = c.getBoundingClientRect()
    if (x >= q.left - 1 && x <= q.right + 1 && y >= q.top && y <= q.bottom) return true
  }
  return false
}

// où l'image est vraiment dessinée dans sa boîte (object-fit / object-position)
function dessin(img) {
  const b = img.getBoundingClientRect()
  const nw = img.naturalWidth, nh = img.naturalHeight
  const cs = getComputedStyle(img)
  let sx = b.width / nw, sy = b.height / nh
  if (cs.objectFit === 'cover') sx = sy = Math.max(sx, sy)
  else if (cs.objectFit === 'contain') sx = sy = Math.min(sx, sy)
  const w = nw * sx, h = nh * sy
  const [px = '50%', py = '50%'] = cs.objectPosition.split(' ')
  const pos = (v, libre) => (v.endsWith('%') ? (libre * parseFloat(v)) / 100 : parseFloat(v) || 0)
  return { x: b.left + pos(px, b.width - w), y: b.top + pos(py, b.height - h), w, h }
}

export default function CurseurAira() {
  const anneau = useRef(null)
  const loupe = useRef(null)

  useEffect(() => {
    const souris = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!souris.matches || calme.matches) return
    const an = anneau.current
    const lo = loupe.current
    const racine = document.documentElement
    let actif = false
    let s = { x: -100, y: -100 }
    let a = { x: -100, y: -100 }
    let mode = ''
    let img = null
    let presse = 1
    let raf = 0
    let tic = 0

    let fonce = null
    const etat = (m, el, cible) => {
      // la couleur de l'anneau suit le fond à chaque lecture, même si l'état ne change pas
      if (cible) {
        const f = surFonce(cible)
        if (f !== fonce) { fonce = f; an.classList.toggle('curseur-aira__anneau--clair', f) }
      }
      if (m === mode && el === img) return
      mode = m
      an.dataset.mode = m
      racine.classList.toggle('curseur-aira-texte', m === 'texte')
      if (m === 'loupe') {
        img = el
        lo.style.backgroundImage = `url("${el.currentSrc || el.src}")`
        lo.classList.remove('curseur-aira__loupe--vue')
        void lo.offsetWidth
        lo.classList.add('curseur-aira__loupe--vue')
      } else {
        img = null
        lo.classList.remove('curseur-aira__loupe--vue')
      }
    }

    const lire = (cible, x, y) => {
      if (!cible) return etat('', null, null)
      if (cible.closest(SAISIE)) return etat('texte', null, cible)
      // l'écran de projet peut être recouvert par un calque : on regarde tout ce qui est sous la souris
      const ecran = document.elementsFromPoint(x, y).find((n) => n.matches(ECRAN))
      const clic = cible.closest(CLIQUABLE)
      // un vrai bouton posé par-dessus l'écran (« Voir le projet ») garde la main
      if (ecran && ecran.naturalWidth && !(clic && !clic.contains(ecran) && clic.matches('a,button,[role="button"]') && clic.getBoundingClientRect().width < ecran.getBoundingClientRect().width))
        return etat('loupe', ecran, cible)
      if (clic) return etat('bouton', null, cible)
      if (surLettre(x, y)) return etat('texte', null, cible)
      etat('', null, cible)
    }

    const dessiner = () => {
      raf = 0
      a.x += (s.x - a.x) * 0.2
      a.y += (s.y - a.y) * 0.2
      an.style.transform = `translate3d(${a.x}px,${a.y}px,0) scale(${presse})`
      lo.style.transform = `translate3d(${s.x}px,${s.y}px,0)`
      if (img) {
        const d = dessin(img)
        lo.style.backgroundSize = `${d.w * ZOOM}px ${d.h * ZOOM}px`
        lo.style.backgroundPosition = `${RAYON - (s.x - d.x) * ZOOM}px ${RAYON - (s.y - d.y) * ZOOM}px`
      }
      // la page défile sous une souris immobile : on relit ce qu'il y a dessous de temps en temps
      if (++tic % 10 === 0) lire(document.elementFromPoint(s.x, s.y), s.x, s.y)
      if (Math.abs(s.x - a.x) > 0.2 || Math.abs(s.y - a.y) > 0.2) raf = requestAnimationFrame(dessiner)
    }
    const lancer = () => { if (!raf) raf = requestAnimationFrame(dessiner) }

    const bouge = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      s = { x: e.clientX, y: e.clientY }
      if (!actif) {
        actif = true
        a = { ...s }
        racine.classList.add('curseur-aira-actif')
        an.classList.add('curseur-aira__anneau--vu')
      }
      lire(e.target instanceof Element ? e.target : null, s.x, s.y)
      lancer()
    }
    const defile = () => { if (actif) { lire(document.elementFromPoint(s.x, s.y), s.x, s.y); lancer() } }
    const sortie = () => {
      actif = false
      an.classList.remove('curseur-aira__anneau--vu')
      racine.classList.remove('curseur-aira-actif', 'curseur-aira-texte')
      etat('', null, null)
    }
    const appui = (e) => { if (e.button === 0 && actif) { presse = 0.85; an.style.transform = `translate3d(${a.x}px,${a.y}px,0) scale(.85)` } }
    const relache = () => { presse = 1; an.style.transform = `translate3d(${a.x}px,${a.y}px,0) scale(1)` }

    window.addEventListener('pointermove', bouge, { passive: true })
    window.addEventListener('pointerdown', appui, { passive: true })
    window.addEventListener('pointerup', relache, { passive: true })
    window.addEventListener('scroll', defile, { passive: true, capture: true })
    racine.addEventListener('mouseleave', sortie)
    return () => {
      window.removeEventListener('pointermove', bouge)
      window.removeEventListener('pointerdown', appui)
      window.removeEventListener('pointerup', relache)
      window.removeEventListener('scroll', defile, { capture: true })
      racine.removeEventListener('mouseleave', sortie)
      if (raf) cancelAnimationFrame(raf)
      racine.classList.remove('curseur-aira-actif', 'curseur-aira-texte')
    }
  }, [])

  return (
    <div className="curseur-aira" aria-hidden="true">
      <div ref={loupe} className="curseur-aira__loupe" />
      <div ref={anneau} className="curseur-aira__anneau" />
    </div>
  )
}
