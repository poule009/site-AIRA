import { useTheme } from './useTheme.js'
import { Lune, Soleil } from './Icones.jsx'
import './theme.css'

// Bouton rond lune / soleil (menu en version ordinateur).
export default function BoutonTheme({ className = '' }) {
  const { sombre, basculer } = useTheme()
  return (
    <button type="button" className={('btheme ' + className).trim()} onClick={basculer} aria-pressed={sombre} aria-label={sombre ? 'Passer en mode clair' : 'Passer en mode sombre'} title={sombre ? 'Mode clair' : 'Mode sombre'}>
      {sombre ? <Soleil /> : <Lune />}
    </button>
  )
}
