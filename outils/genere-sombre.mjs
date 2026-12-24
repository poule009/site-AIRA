// Génère src/theme/sombre.css : la version sombre du site, SANS toucher aux feuilles de style d'origine.
// Chaque règle qui contient une couleur (texte, fond, bordure) est recopiée sous  html[data-theme="dark"]  avec la couleur sombre équivalente.
// Le mode clair reste donc identique au pixel. Lancer :  node outils/genere-sombre.mjs
import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'

const SRC = path.resolve('src')
const SORTIE = path.join(SRC, 'theme', 'sombre.css')
const EXCLUS = ['theme/', 'curseur/', 'styles/fonts.css']

// ---------- couleurs ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
function lireCouleur(s) {
  s = s.trim().toLowerCase()
  if (s === 'white') return { r: 255, g: 255, b: 255, a: 1 }
  if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 }
  let m = s.match(/^#([0-9a-f]{3,8})$/)
  if (m) {
    let h = m[1]
    if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('')
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 }
  }
  m = s.match(/^rgba?\(\s*([^)]*)\)$/)
  if (m) {
    const p = m[1].replace(/[,/]/g, ' ').split(/\s+/).filter(Boolean)
    if (p.length < 3) return null
    const v = (x) => (x.endsWith('%') ? (parseFloat(x) / 100) * 255 : parseFloat(x))
    const a = p[3] === undefined ? 1 : p[3].endsWith('%') ? parseFloat(p[3]) / 100 : parseFloat(p[3])
    return { r: v(p[0]), g: v(p[1]), b: v(p[2]), a }
  }
  return null
}
function versHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2
  let h = 0, s = 0
  if (mx !== mn) {
    const d = mx - mn
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn)
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4
    h *= 60
  }
  return { h, s, l }
}
function depuisHsl({ h, s, l }) {
  const f = (n) => { const k = (n + h / 30) % 12; const a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)) }
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) }
}
const hex = ({ r, g, b }) => '#' + [r, g, b].map((x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('')
const sortie = (c, a) => (a >= 0.999 ? hex(c) : `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)} / ${+a.toFixed(3)})`)
const lum = (c) => versHsl(c).l
const estRose = (c) => { const { h, s } = versHsl(c); return s > 0.55 && (h > 320 || h < 5) }

// Palette sombre classique : noir et gris neutres (aucune teinte), texte blanc cassé, rose de marque pour les accents
const K = {
  // Niveaux de surface : plus c'est « haut », plus c'est clair (règle des design systems sombres)
  page: '#111113', // 0 : fond de page
  rehaut: '#1c1c1f', // 1 : panneaux et bandes posés sur la page
  carte: '#2a2a2e', // 2 : cartes et papiers posés sur un panneau ou sur la page
  haut: '#38383d', // 3 : boutons secondaires, onglets, champs, survols
  trait: '#3f3f46', // filets et bordures, lisibles sur les niveaux 1 et 2
  contour: '#71717a', // contours de champ
  bloc: '#09090b', // anciennes sections encre : un cran plus profond que la page
  texte: '#f5f5f7', // texte principal (pas de blanc pur)
  texte2: '#a1a1a6', // texte secondaire
  rose: '#f3a6c0', // rose pâle du kit, pour les petits textes roses sur fond sombre
}
// boutons encre (fond plein) : en sombre ils passent en blanc, texte noir
const BOUTON_FOND = '#f5f5f7', BOUTON_TEXTE = '#111113'
const SPECIAL_TEXTE = { '#1c1220': K.texte, '#2c2231': K.texte, '#d81e5b': K.rose, '#b8174c': K.rose, '#6b6272': K.texte2, '#6e6878': K.texte2, '#6e6470': K.texte2, '#8c8290': K.texte2, '#8f8698': K.texte2, '#8a8494': K.texte2 }

const NEUTRES = new Set(['#faf8f5', '#f1eee9', '#ede6dc', '#fbf3ef', '#e6e0d8'])
let CTX = { carte: false, bouton: false }
function fondSombre(c) {
  const a = c.a, L = lum(c), { h, s } = versHsl(c), h6 = hex(c)
  if (estRose(c) && L < 0.6) return null // rose de marque : ne bouge pas
  if (h6 === '#1c1220') return a >= 0.999 ? (CTX.bouton ? BOUTON_FOND : K.bloc) : a <= 0.2 ? sortie({ r: 250, g: 248, b: 245 }, a * 1.7) : null
  if (c.r === 0 && c.g === 0 && c.b === 0) return null
  if (L < 0.62 && CTX.demarrer && a >= 0.999) return BOUTON_FOND
  // blocs violet foncé du kit : même rôle, en gris neutre
  if (L < 0.3 && s > 0.08 && h > 250 && h < 345) return sortie(lireCouleur(L < 0.1 ? K.bloc : K.carte), a)
  if (L < 0.62) return null // tons sombres ou moyens : inchangés
  if (CTX.demarrer && a >= 0.999) return BOUTON_FOND
  if (h6 === '#ffffff' && a >= 0.999 && CTX.carte) return K.carte // blanc arrondi / avec ombre = carte
  const chroma = (Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)) / 255
  const palier = (L >= 0.985 || h6 === '#faf8f5') ? 0 : L >= 0.93 ? 1 : L >= 0.86 ? 2 : 3
  const neutre = chroma <= 0.06 || NEUTRES.has(h6)
  if (neutre) return sortie(lireCouleur([K.page, K.rehaut, K.haut, K.trait][palier]), a)
  if (s < 0.35 || (h > 250 && h < 345)) return sortie(lireCouleur([K.page, K.rehaut, K.haut, K.trait][palier]), a)
  return sortie(depuisHsl({ h, s: Math.min(s, 0.45) * 0.6, l: [0.115, 0.15, 0.19, 0.24][palier] }), a)
}
function texteSombre(c) {
  const a = c.a, L = lum(c), h6 = hex(c)
  if (SPECIAL_TEXTE[h6]) return sortie(lireCouleur(SPECIAL_TEXTE[h6]), a)
  if (estRose(c)) return L < 0.7 ? sortie(lireCouleur(K.rose), a) : null
  if (L >= 0.65) return null // texte déjà clair (sur blocs sombres)
  if (L <= 0.12) return sortie(lireCouleur(K.texte), a)
  const { h, s } = versHsl(c)
  return sortie(depuisHsl({ h, s: s > 0.35 ? s * 0.8 : 0, l: clamp(0.97 - (L - 0.098) * 0.8, 0.66, 0.95) }), a)
}
function traitSombre(c) {
  const a = c.a, L = lum(c), h6 = hex(c)
  if (estRose(c) && L < 0.6) return null
  if (h6 === '#1c1220') return a >= 0.999 ? K.texte : sortie({ r: 250, g: 248, b: 245 }, clamp(a * 1.3, 0, 1))
  if (c.r === 0 && c.g === 0 && c.b === 0) return null
  if (L >= 0.8) return sortie(lireCouleur(K.trait), a)
  if (L >= 0.62) return sortie(lireCouleur(K.contour), a)
  return null // les autres tons sombres (cadres, bordures sombres du kit) restent sombres
}
const PAR_GROUPE = { texte: texteSombre, fond: fondSombre, trait: traitSombre }

// ---------- propriétés ----------
function groupe(prop) {
  prop = prop.toLowerCase()
  if (['color', '-webkit-text-fill-color', 'caret-color', 'text-decoration-color', 'fill', 'stroke'].includes(prop)) return 'texte'
  if (prop === 'background' || prop === 'background-color' || prop === 'background-image') return 'fond'
  if (prop.startsWith('border') || prop.startsWith('outline')) return 'trait'
  if (prop === 'box-shadow') return 'ombre'
  return null
}

// ---------- jetons (var(--x)) ----------
const jetons = {}
{
  const t = postcss.parse(fs.readFileSync(path.join(SRC, 'styles/tokens.css'), 'utf8'))
  t.walkDecls(/^--/, (d) => { if (lireCouleur(d.value)) jetons[d.prop] = d.value.trim() })
}
const RE_COULEUR = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b/g
function transformerValeur(val, grp) {
  let v = val.replace(/var\(\s*(--[\w-]+)\s*\)/g, (m, nom) => jetons[nom] ?? m)
  const original = v
  if (grp === 'ombre') {
    // box-shadow : on ne change que les anneaux et filets (0 0 0 Npx couleur, souvent « inset »), jamais les vraies ombres portées
    const couches = []; let prof = 0, cur = ''
    for (const ch of v) { if (ch === '(') prof++; if (ch === ')') prof--; if (ch === ',' && prof === 0) { couches.push(cur); cur = '' } else cur += ch }
    couches.push(cur)
    v = couches.map((couche) => {
      if (!/^\s*(inset\s+)?0(px)?\s+0(px)?\s+0(px)?\s+[\d.]+px/i.test(couche) && !/^\s*0(px)?\s+0(px)?\s+0(px)?\s+[\d.]+px\s+(inset)?/i.test(couche)) return couche
      return couche.replace(RE_COULEUR, (m) => {
        const c = lireCouleur(m); if (!c) return m
        const r = traitSombre(c)
        return r ?? m
      })
    }).join(',')
  } else {
    v = v.replace(RE_COULEUR, (m) => {
      const c = lireCouleur(m); if (!c) return m
      const r = PAR_GROUPE[grp](c)
      return r ?? m
    })
  }
  return v !== original ? v : null
}

// ---------- parcours des CSS ----------
function* fichiers(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* fichiers(p)
    else if (e.name.endsWith('.css')) yield p
  }
}
const PREFIXE = 'html[data-theme="dark"]'
function prefixer(sel) {
  sel = sel.trim()
  if (sel === ':root' || sel === 'html') return PREFIXE
  if (sel.startsWith(':root ') || sel.startsWith('html ')) return PREFIXE + sel.replace(/^(:root|html)/, '')
  if (sel.startsWith('html.') || sel.startsWith('html[') || sel.startsWith('html:')) return PREFIXE + sel.slice(4)
  return PREFIXE + ' ' + sel
}
function chaineAt(rule) {
  const chaine = []
  for (let p = rule.parent; p && p.type !== 'root'; p = p.parent) {
    if (p.type === 'atrule') chaine.unshift(p)
  }
  return chaine
}

const sorties = []
const tous = []
let nbRegles = 0
const fichs = [...fichiers(SRC)].sort().filter((f) => !EXCLUS.some((x) => path.relative(SRC, f).replaceAll('\\', '/').startsWith(x) || path.relative(SRC, f).replaceAll('\\', '/') === x))
for (const f of fichs) {
  const racine = postcss.parse(fs.readFileSync(f, 'utf8'), { from: f })
  const blocs = []
  racine.walkRules((rule) => {
    if (chaineAt(rule).some((a) => /keyframes|font-face/.test(a.name))) return
    // rubans et scotchs : ils restent roses, comme en clair
    // nuanciers : une palette montrée en exemple garde ses vraies couleurs
    if (/__(couleurs|nuancier|palette)\b[^,]*\bspan|__(nuance|pastille-couleur)/.test(rule.selector)) return
    if (/__(ruban|scotch)/.test(rule.selector) && !/__(ruban|scotch)[a-z0-9-]*\s+\S/.test(rule.selector)) return
    const decls = []
    let rond = false, ombre = false
    rule.each((n) => { if (n.type === 'decl') { if (n.prop === 'border-radius' && !/^\s*0(px)?\s*$/.test(n.value)) rond = true; if (n.prop === 'box-shadow' && !/^\s*none\s*$/.test(n.value)) ombre = true } })
    CTX = { carte: rond || ombre, bouton: /bouton|button|btn|onglet|filtre|pastille|pilule|cta|tab\b|__lien/i.test(rule.selector), demarrer: /bouton-demarrer-mon-projet/.test(rule.selector) && !/,/.test(rule.selector) }
    rule.each((n) => {
      if (n.type !== 'decl') return
      const g = groupe(n.prop)
      if (!g) return
      const nv = transformerValeur(n.value, g)
      if (nv && nv !== n.value) decls.push(`${n.prop}:${nv}${n.important ? ' !important' : ''}`)
    })
    let inverse = false
    if (CTX.bouton && decls.some((d) => /^background(-color)?:/.test(d) && d.includes(BOUTON_FOND))) {
      for (let i = decls.length - 1; i >= 0; i--) if (/^color:/.test(decls[i])) decls.splice(i, 1)
      decls.push(`color:${BOUTON_TEXTE}`)
      inverse = true
    }
    if (!decls.length) return
    const chaine = chaineAt(rule).map((a) => `@${a.name} ${a.params}`).join(' | ')
    blocs.push({ chaine, decl: decls.join(';'), sels: rule.selectors.map(prefixer) })
    // le texte posé dans un élément intérieur du bouton suit aussi
    if (inverse) {
      const dedans = rule.selectors.filter((x) => !x.includes('::')).map((x) => prefixer(x) + ' *')
      if (dedans.length) blocs.push({ chaine, decl: `color:${BOUTON_TEXTE} !important`, sels: dedans })
    }
    nbRegles++
  })
  if (blocs.length) tous.push({ f: path.relative(SRC, f).replaceAll('\\', '/'), blocs })
}
// regroupement : une déclaration identique répétée >= 20 fois devient une seule règle (placée à sa première occurrence)
const compte = new Map()
for (const { blocs } of tous) for (const b of blocs) { const k = b.chaine + '§' + b.decl; compte.set(k, (compte.get(k) || 0) + 1) }
const groupes = new Map()
// listes de sélecteurs découpées par paquets de 60 : certains navigateurs ignorent les règles à très longue liste de sélecteurs
const ecrire = (b, sels) => {
  const paquets = []
  for (let i = 0; i < sels.length; i += 60) paquets.push(sels.slice(i, i + 60))
  return paquets.map((p) => { let txt = `${p.join(',')}{${b.decl}}`; if (b.chaine) for (const a of b.chaine.split(' | ').reverse()) txt = `${a}{${txt}}`; return txt }).join('\n')
}
for (const { f, blocs } of tous) {
  const lignes = []
  for (const b of blocs) {
    const k = b.chaine + '§' + b.decl
    if (compte.get(k) >= 20) {
      if (!groupes.has(k)) { groupes.set(k, { b, sels: [] }); lignes.push({ k }) }
      groupes.get(k).sels.push(...b.sels)
    } else lignes.push({ b })
  }
  sorties.push({ f, lignes })
}
const sortiesTexte = sorties.map(({ f, lignes }) => `/* ${f} */\n` + lignes.map((l) => (l.k ? ecrire(groupes.get(l.k).b, groupes.get(l.k).sels) : ecrire(l.b, l.b.sels))).join('\n'))

// ---------- styles en ligne (posés par le JSX ou par JavaScript : on les retrouve par leur texte dans l'attribut style) ----------
function* sources(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (e.name !== 'theme') yield* sources(p) }
    else if (/\.(jsx|js)$/.test(e.name)) yield p
  }
}
const couleursEnLigne = new Set()
for (const f of sources(SRC)) {
  const t = fs.readFileSync(f, 'utf8')
  for (const m of t.matchAll(/#[0-9a-fA-F]{6}\b/g)) couleursEnLigne.add(m[0].toLowerCase())
}
const refs = [...couleursEnLigne].map((h) => ({ txt: (({ r, g, b }) => `rgb(${r}, ${g}, ${b})`)(lireCouleur(h)), c: lireCouleur(h) }))
for (const [nom, val] of Object.entries(jetons)) refs.push({ txt: `var(${nom})`, c: lireCouleur(val) })
const lignesInline = []
const PRE = 'html[data-theme="dark"]'
for (const { txt, c } of refs) {
  const t = texteSombre(c)
  if (t) lignesInline.push(`${PRE} [style^="color: ${txt}"],${PRE} [style*="; color: ${txt}"]{color:${t} !important}`)
  const f = fondSombre(c)
  if (f) lignesInline.push(`${PRE} [style^="background: ${txt}"],${PRE} [style*="; background: ${txt}"],${PRE} [style^="background-color: ${txt}"],${PRE} [style*="; background-color: ${txt}"]{background:${f} !important}`)
  // anneaux en box-shadow : « rgb(…) 0px 0px 0px 1px inset »
  const tr = traitSombre(c)
  if (tr) for (const w of ['1px', '1.5px', '2px', '3px']) lignesInline.push(`${PRE} [style*="box-shadow: ${txt} 0px 0px 0px ${w} inset"]{box-shadow:${tr} 0px 0px 0px ${w} inset !important}`)
}
// pastille active du filtre « Travaux » : fond blanc posé par JavaScript, le texte reste encre
lignesInline.push(`${PRE} [data-sb-garde]{color:${BOUTON_TEXTE} !important}`)
lignesInline.push(`${PRE} [data-sb-garde-fond]{background:${BOUTON_FOND} !important}`)

const entete = `/* GÉNÉRÉ par outils/genere-sombre.mjs : ne pas modifier à la main.\n   Version sombre du site : noir, gris neutres, blanc et rose, appliqués sous html[data-theme="dark"]. Le mode clair n'est pas touché. */\nhtml[data-theme="dark"]{color-scheme:dark}\n`
fs.mkdirSync(path.dirname(SORTIE), { recursive: true })
fs.writeFileSync(SORTIE, entete + '\n' + sortiesTexte.join('\n\n') + '\n\n/* styles en ligne */\n' + lignesInline.join('\n') + '\n')
console.log('fichiers lus', fichs.length, '| règles sombres', nbRegles, '| styles en ligne', lignesInline.length, '| taille', (fs.statSync(SORTIE).size / 1024).toFixed(0), 'Ko')
