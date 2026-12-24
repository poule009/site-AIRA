// Choix clair / sombre. Le choix de la personne est mémorisé ; sans choix, le site suit le réglage de l'appareil.
const CLE = 'aira-theme'
const EVT = 'aira-theme'

const lire = () => { try { const v = localStorage.getItem(CLE); return v === 'sombre' || v === 'clair' ? v : null } catch { return null } }
const systeme = () => (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair')

export const themeActuel = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'sombre' : 'clair')

function poser(voulu_) {
  // L'administration et Mon espace n'ont pas de version sombre : ils restent clairs, même sur un appareil réglé en sombre.
  const clairSeulement = /\/(admin|mon-espace)(\/|$)/.test(window.location.pathname + window.location.hash)
  const t = clairSeulement ? 'clair' : voulu_
  // là où il n'y a que le clair, le bouton lune / soleil est caché
  document.documentElement.toggleAttribute('data-clair-seul', clairSeulement)
  document.documentElement.setAttribute('data-theme', t === 'sombre' ? 'dark' : 'light')
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t === 'sombre' ? '#111113' : '#ffffff')
  window.dispatchEvent(new CustomEvent(EVT, { detail: t }))
}

// Les couleurs sombres ne sont téléchargées que si on en a besoin.
let styles = null
let voulu = 'clair'
function appliquer(t) {
  voulu = t
  if (t !== 'sombre') { poser(t); return Promise.resolve() }
  styles = styles || import('./sombre.css').catch((e) => { styles = null; throw e })
  return styles.then(() => { if (voulu === 'sombre') poser('sombre') })
}

export const rafraichirTheme = () => appliquer(lire() || systeme())

export function initTheme() {
  const pret = appliquer(lire() || systeme())
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const suivre = () => { if (!lire()) appliquer(systeme()) }
    if (mq.addEventListener) mq.addEventListener('change', suivre)
  }
  return pret
}

export function basculerTheme() {
  const n = themeActuel() === 'sombre' ? 'clair' : 'sombre'
  try { localStorage.setItem(CLE, n) } catch { /* stockage indisponible : le choix vaut pour cette visite */ }
  appliquer(n)
}

export const abonnerTheme = (cb) => { window.addEventListener(EVT, cb); return () => window.removeEventListener(EVT, cb) }
