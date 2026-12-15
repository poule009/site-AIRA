import { useState } from 'react'
import './DetailFacultatif.css'

export default function DetailFacultatif({ className, titre, valeur, onChange, placeholder }) {
  const [ouvert, setOuvert] = useState(Boolean(valeur))
  return (
    <div className={'detailfacultatif__det-1' + (className ? ' ' + className : '')}>
      <button className="detailfacultatif__titre-1" type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        <p className="detailfacultatif__ce-que-vous-recevez-1">{titre}</p>
        <p className="detailfacultatif__x-1">{ouvert ? '−' : '+'}</p>
      </button>
      {ouvert && (
        <textarea className="detailfacultatif__contenu-1" autoFocus rows={3} aria-label={titre} value={valeur} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  )
}
