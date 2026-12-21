import './Sig.css'

// Signature AIRA : un mot du titre souligné d'un trait manuscrit rose (même trait que « coule. » sur l'accueil).
// encre = true : on garde la couleur du texte et on ne met que le trait.
export default function Sig({ children, encre }) {
  return (
    <span className={'sig' + (encre ? ' sig--encre' : '')}>
      {children}
      <svg className="sig__trait" viewBox="0 0 269 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M2.5 11.7671C53.0867 -0.232931 98.2533 -0.232931 143.42 9.76707C188.587 19.7671 224.72 19.7671 266.273 3.76707" />
      </svg>
    </span>
  )
}
