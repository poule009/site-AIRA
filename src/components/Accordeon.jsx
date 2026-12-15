import { useState } from 'react'
import './Accordeon.css'

export default function Accordeon({ question, reponse, className }) {
  const [ouvert, setOuvert] = useState(false)
  return (
      <div className={'accordeon__etat-ouvert-1' + (className ? ' ' + className : '')}>
        <button className="accordeon__rangee-1" type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
          <p className="accordeon__question-1">{question}</p>
          <p className="accordeon__x-1">{ouvert ? '−' : '+'}</p>
        </button>
        {ouvert && (
        <p className="accordeon__reponse-1">{reponse}</p>
        )}
      </div>
  )
}
