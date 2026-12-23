import { useEffect } from 'react'
import './EnTeteCache.css'

// Sur téléphone, le haut de page s'efface quand on descend et revient dès qu'on remonte.
export default function useEnTeteCache(pathname) {
  useEffect(() => {
    const racine = document.documentElement
    let dernier = window.scrollY
    const suivre = () => {
      const y = Math.max(0, window.scrollY)
      if (y < 80) racine.classList.remove('entete-cache')
      else if (y - dernier > 6) racine.classList.add('entete-cache')
      else if (dernier - y > 6) racine.classList.remove('entete-cache')
      else return
      dernier = y
    }
    window.addEventListener('scroll', suivre, { passive: true })
    return () => {
      window.removeEventListener('scroll', suivre)
      racine.classList.remove('entete-cache')
    }
  }, [pathname])
}
