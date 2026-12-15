import { useState } from 'react'
import './DetailCentre.css'

export default function DetailCentre({ titre, contenu, className }) {
  const [ouvert, setOuvert] = useState(false)
  return (
      <div className={'detailcentre__etat-ouvert-1' + (className ? ' ' + className : '')}>
        <button className="detailcentre__titre-1" type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
          <p className="detailcentre__ce-que-vous-recevez-1">{titre}</p>
          <p className="detailcentre__x-1">{ouvert ? '−' : '+'}</p>
        </button>
        {ouvert && (
        <p className="detailcentre__contenu-1">{contenu}</p>
        )}
      </div>
  )
}
