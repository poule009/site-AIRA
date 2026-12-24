// Les logos et icônes sont des images SVG avec leurs couleurs « cuites » dedans : le CSS ne peut pas les changer.
// En mode sombre, on remplace donc la source de chaque <img> SVG par une copie aux couleurs sombres (mêmes règles que sombre.css).
import { themeActuel, abonnerTheme } from './theme.js'

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const hex2rgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) } }
const rgb2hex = ({ r, g, b }) => '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')
function hsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2
  let h = 0, s = 0
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60 }
  return { h, s, l }
}
function depuis({ h, s, l }) {
  const f = (n) => { const k = (n + h / 30) % 12; const a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)) }
  return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 }
}
const rose = (c) => { const { h, s } = hsl(c); return s > 0.55 && (h > 320 || h < 5) }
const PAGE = '#111113', REHAUT = '#1c1c1f', CARTE = '#2a2a2e', HAUT = '#38383d', TRAIT = '#3f3f46', CONTOUR = '#71717a', TEXTE = '#f5f5f7'
const NEUTRES = new Set(['#faf8f5', '#f1eee9', '#ede6dc', '#fbf3ef', '#e6e0d8'])

function fond(h6, c) {
  const { h, s, l } = hsl(c)
  if (rose(c) && l < 0.6) return h6
  if (l < 0.62) return h6
  const palier = l >= 0.985 || h6 === '#faf8f5' ? 0 : l >= 0.93 ? 1 : l >= 0.86 ? 2 : 3
  const chroma = (Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)) / 255
  if (chroma <= 0.06 || NEUTRES.has(h6) || s < 0.35 || (h > 250 && h < 345)) return palier === 0 && h6 === '#ffffff' ? CARTE : [PAGE, REHAUT, HAUT, TRAIT][palier]
  return rgb2hex(depuis({ h, s: Math.min(s, 0.5) * 0.7, l: [0.115, 0.14, 0.17, 0.22][palier] }))
}
function trait(h6, c) {
  const { l } = hsl(c)
  if (rose(c) && l < 0.6) return h6
  if (h6 === '#1c1220') return TEXTE
  if (l >= 0.8) return TRAIT
  if (l >= 0.62) return CONTOUR
  return h6
}
// Un aplat d'encre est un « bloc » (pastille, onglet, vague du pied de page) : il reste sombre, un cran plus profond que la page.
function aplatEncre(large) { return large ? '#09090b' : HAUT }

export function recolorerSvg(txt) {
  const large = /\bwidth=["']?(\d+(?:\.\d+)?)/.exec(txt)?.[1] >= 200
  // « blanc » dans une image qui contient aussi des aplats foncés ou roses = un trait ou un signe blanc (coche, flèche) : on le garde.
  // « blanc » dans une image qui n'a que des tons clairs = du papier (ticket, carte) : il passe en sombre.
  let blancEstSigne = false
  for (const m of txt.matchAll(/\bfill\s*=\s*\\?["'](#[0-9a-fA-F]{3,6})\\?["']/g)) {
    const h = m[1].length === 4 ? '#' + m[1].slice(1).split('').map((x) => x + x).join('') : m[1]
    if (hsl(hex2rgb(h)).l < 0.62) { blancEstSigne = true; break }
  }
  return txt.replace(/\b(fill|stroke)(\s*=\s*)(\\?["'])(#[0-9a-fA-F]{3,6}|white)\3/g, (m, attr, eq, q, h) => {
    let h6 = h.toLowerCase()
    if (h6 === 'white') { if (blancEstSigne) return m; h6 = '#ffffff' }
    else if (h6.length === 4) h6 = '#' + h6.slice(1).split('').map((x) => x + x).join('')
    const c = hex2rgb(h6)
    let n
    if (attr === 'fill') n = h6 === '#1c1220' ? aplatEncre(large) : h6 === '#1f7a4d' ? '#3ba873' : fond(h6, c)
    else n = h6 === '#1f7a4d' ? '#3ba873' : trait(h6, c)
    return n === h6 ? m : `${attr}${eq}${q}${n}${q}`
  })
}

// ---------- remplacement des sources ----------
const cache = new Map() // source d'origine -> source sombre (ou null = rien à changer)
const enAttente = new Map()

function depuisDataUri(src) {
  const virg = src.indexOf(',')
  const entete = src.slice(0, virg), corps = src.slice(virg + 1)
  let txt
  try { txt = /;base64/.test(entete) ? decodeURIComponent(escape(atob(corps))) : decodeURIComponent(corps) } catch { return null }
  const n = recolorerSvg(txt)
  if (n === txt) return null
  return 'data:image/svg+xml,' + encodeURIComponent(n)
}
async function versSombre(src) {
  if (cache.has(src)) return cache.get(src)
  if (/^data:image\/svg\+xml/i.test(src)) { const r = depuisDataUri(src); cache.set(src, r); return r }
  if (!/\.svg(\?|#|$)/i.test(src)) { cache.set(src, null); return null }
  if (enAttente.has(src)) return enAttente.get(src)
  const p = fetch(src).then((r) => r.text()).then((txt) => {
    const n = recolorerSvg(txt)
    const r = n === txt ? null : URL.createObjectURL(new Blob([n], { type: 'image/svg+xml' }))
    cache.set(src, r); enAttente.delete(src); return r
  }).catch(() => { cache.set(src, null); enAttente.delete(src); return null })
  enAttente.set(src, p)
  return p
}
function sync(src) { // réponse immédiate quand c'est déjà connu ou quand c'est une image intégrée
  if (cache.has(src)) return cache.get(src)
  if (/^data:image\/svg\+xml/i.test(src)) { const r = depuisDataUri(src); cache.set(src, r); return r }
  return undefined
}

function traiter(img) {
  if (themeActuel() !== 'sombre') return
  const src = img.getAttribute('src')
  if (!src) return
  if (img.dataset.sbSombre === src) return // c'est déjà la version sombre
  const direct = sync(src)
  const poser = (n) => { if (!n || img.getAttribute('src') !== src) return; img.dataset.sbOrig = src; img.dataset.sbSombre = n; img.setAttribute('src', n) }
  if (direct !== undefined) poser(direct)
  else versSombre(src).then(poser)
}
function revenir(img) {
  if (img.dataset.sbOrig) { img.setAttribute('src', img.dataset.sbOrig); delete img.dataset.sbOrig; delete img.dataset.sbSombre }
}

export function installerSvgSombre() {
  const tout = () => document.querySelectorAll('img').forEach(themeActuel() === 'sombre' ? traiter : revenir)
  const obs = new MutationObserver((muts) => {
    if (themeActuel() !== 'sombre') return
    for (const m of muts) {
      if (m.type === 'attributes') traiter(m.target)
      else m.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') traiter(n); else n.querySelectorAll && n.querySelectorAll('img').forEach(traiter) })
    }
  })
  obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] })
  const off = abonnerTheme(tout)
  tout()
  return () => { obs.disconnect(); off() }
}
