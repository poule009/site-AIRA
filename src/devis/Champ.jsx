import './Champ.css'

export default function Champ({ className, id, libelle, valeur, onChange, placeholder, type = "text", inputMode, autoComplete }) {
  return (
      <label className={'champ__champ-1' + (className ? ' ' + className : '')}>
        <p className="champ__libelle-1">{libelle}</p>
        <div className="champ__saisie-1">
          <input className="champ__saisie-texte-1" id={id} name={id} type={type} inputMode={inputMode} autoComplete={autoComplete} value={valeur} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        </div>
      </label>
  )
}
