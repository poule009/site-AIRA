import { createContext, useContext } from 'react'

export const NavCtx = createContext({ aller: () => {}, etat: 'envoyee', page: 'main', prevenir: () => {} })
export const useNav = () => useContext(NavCtx)

// Lien du parcours : « to » est le nom d'un écran (voir ETATS / Ecrans). « main » = vue d'ensemble de la demande en cours.
// Un lien « # » est une action pas encore reliée au serveur (téléchargement, ouverture d'un fichier…).
const SORTIES = { '/devis': '/devis', '/aide': '/aide' }
export function A({ to, children, ...p }) {
  const { aller, prevenir, urlDe } = useNav()
  const clic = (e) => {
    e.preventDefault()
    if (to === '#') prevenir((e.currentTarget.textContent || '').trim())
    else if (SORTIES[to]) aller(SORTIES[to], true)
    else aller(to)
  }
  return <a {...p} href={to === '#' ? '#' : urlDe(to)} onClick={clic}>{children}</a>
}
