// Animation continue de l'icône du logo AIRA : chaque morceau du dessin (barres, bras, cercle, point-œil) bouge séparément.
// Les petites icônes sont déjà faites d'une image par morceau ; on les repère et on pose des attributs que le CSS utilise.
// La grande icône (page À propos) est le composant LogoGrand, qui pose lui-même ses attributs.
let entreeFaite = false
const CX = 17 / 34
const CY = 15.63 / 34

function preparer(lien) {
  if (lien.hasAttribute('data-logo-anime')) return
  const groupe = lien.querySelector('[class*="__group-2"]')
  const fond = lien.querySelector('[class*="__vector-1"]')
  if (!groupe || !fond) return
  const morceaux = Array.from(groupe.children).filter((n) => n.tagName === 'IMG')
  if (morceaux.length !== 8) return
  morceaux.forEach((m, i) => m.setAttribute('data-p', String(i + 1)))
  fond.setAttribute('data-p', '0')
  const L = lien.offsetWidth || 30
  lien.style.setProperty('--u', (L / 34).toFixed(4) + 'px')
  // Centre de rotation des « bras » (arc gauche et équerre droite) : le centre de l'anneau
  ;[5, 7].forEach((n) => {
    const m = morceaux[n - 1]
    m.style.transformOrigin = `${(L * CX - m.offsetLeft).toFixed(2)}px ${(L * CY - m.offsetTop).toFixed(2)}px`
  })
  lien.setAttribute('data-logo-anime', '')
  if (!entreeFaite) lien.setAttribute('data-logo-entree', '')
}

function balayer() {
  document.querySelectorAll('[class*="__icone-aira-1"]').forEach(preparer)
  if (!entreeFaite && document.querySelector('[data-logo-anime]')) setTimeout(() => { entreeFaite = true }, 1600)
}

// L'œil (le point central) suit le curseur ; sans mouvement pendant 3 s, il reprend son regard qui vagabonde.
let dernier = null, raf = 0, tempo = 0
function appliquer() {
  raf = 0
  const e = dernier
  document.querySelectorAll('[data-logo-anime]').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (!r.width) return
    let cx = r.left + r.width / 2
    let cy = r.top + r.height * CY
    if (el.hasAttribute('data-logo-grand')) { const s = Math.min(r.width, r.height); cy = r.top + (r.height - s) / 2 + s * CY }
    const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1
    const a = Math.min(1, d / 160) * 0.95
    el.style.setProperty('--ex', ((dx / d) * a).toFixed(3))
    el.style.setProperty('--ey', ((dy / d) * a).toFixed(3))
    el.setAttribute('data-suivi', '')
  })
  clearTimeout(tempo)
  tempo = setTimeout(() => document.querySelectorAll('[data-suivi]').forEach((el) => el.removeAttribute('data-suivi')), 3000)
}

export function installerLogoAnime() {
  balayer()
  new MutationObserver(balayer).observe(document.body, { childList: true, subtree: true })
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('pointermove', (e) => { dernier = e; if (!raf) raf = requestAnimationFrame(appliquer) }, { passive: true })
}
