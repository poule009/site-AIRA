// Les champs des maquettes ordinateur sont dessinés avec un cadre et un petit <input> posé dedans :
// on étire l'input sur tout le cadre pour que le clic n'importe où dans le champ permette d'écrire.
const TYPES = new Set(['text', 'email', 'tel', 'search', 'url', 'number', 'password', ''])
const vus = new WeakSet()

function elargir(el) {
  if (vus.has(el) || el.hasAttribute('data-sans-elargir')) return
  const type = el.tagName === 'TEXTAREA' ? 'textarea' : (el.getAttribute('type') || '').toLowerCase()
  if (type !== 'textarea' && !TYPES.has(type)) return
  const cadre = el.offsetParent
  if (!cadre || cadre === document.body || cadre === document.documentElement) return
  if (!/(^|__)champ|carte|bloc|texte|zone/.test(cadre.className || '') && cadre.offsetWidth < el.offsetWidth + 24) return
  if (cadre.offsetWidth <= el.offsetWidth + 24 && cadre.offsetHeight <= el.offsetHeight + 8) return
  if (cadre.offsetWidth > 760 || cadre.offsetHeight > 320) return
  vus.add(el)
  const gauche = el.offsetLeft
  const haut = el.offsetTop
  Object.assign(el.style, {
    position: 'absolute', left: '0', top: '0', width: '100%', height: '100%', boxSizing: 'border-box',
    paddingLeft: gauche + 'px', paddingRight: gauche + 'px', cursor: 'text',
  })
  if (type === 'textarea') { el.style.paddingTop = haut + 'px'; el.style.paddingBottom = haut + 'px' }
  cadre.style.cursor = 'text'
}

function balayer(racine) {
  racine.querySelectorAll('input, textarea').forEach(elargir)
}

// Clic dans un cadre de champ (mobile compris) : on donne la main au champ qu'il contient.
function surClic(e) {
  const t = e.target
  if (!(t instanceof Element) || t.closest('input, textarea, button, a, label, select')) return
  let cadre = t
  for (let i = 0; i < 3 && cadre && cadre.id !== 'root'; i++, cadre = cadre.parentElement) {
    const champs = cadre.querySelectorAll('input:not([type=file]):not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea')
    if (champs.length === 1) {
      const r = cadre.getBoundingClientRect()
      const c = getComputedStyle(cadre)
      const avecCadre = c.boxShadow !== 'none' || parseFloat(c.borderTopWidth) > 0 || c.backgroundColor !== 'rgba(0, 0, 0, 0)'
      if (avecCadre && r.height < 340 * (r.width / Math.max(cadre.offsetWidth, 1))) { champs[0].focus(); return }
    }
    if (champs.length > 1) return
  }
}

export function installerChamps() {
  document.addEventListener('click', surClic)
  const racine = document.getElementById('root')
  if (!racine) return
  let prevu = false
  const planifier = () => {
    if (prevu) return
    prevu = true
    requestAnimationFrame(() => { prevu = false; balayer(racine) })
  }
  new MutationObserver(planifier).observe(racine, { childList: true, subtree: true })
  planifier()
}
