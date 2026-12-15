import { useEffect, useState } from 'react'

// Au-dessus de 1024 px de large, le site affiche la version ordinateur.
const REQUETE = '(min-width: 1024px)'

export function useBureau() {
  const [bureau, setBureau] = useState(() => window.matchMedia(REQUETE).matches)
  useEffect(() => {
    const m = window.matchMedia(REQUETE)
    const surChangement = () => setBureau(m.matches)
    m.addEventListener('change', surChangement)
    surChangement()
    return () => m.removeEventListener('change', surChangement)
  }, [])
  return bureau
}

export function adaptatif(Mobile, Bureau) {
  return function Adaptatif(props) {
    const bureau = useBureau()
    return bureau ? <Bureau {...props} /> : <Mobile {...props} />
  }
}
