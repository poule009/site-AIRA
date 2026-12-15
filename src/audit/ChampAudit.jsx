import './ChampAudit.css'

export default function ChampAudit({ className, id, libelle, valeur, onChange, placeholder, type = "text", inputMode, autoComplete }) {
  return (
      <label className={'champaudit__champ-1' + (className ? ' ' + className : '')}>
        <p className="champaudit__libelle-1">{libelle}</p>
        <div className="champaudit__zone-1">
          <input className="champaudit__saisie-1" id={id} name={id} type={type} inputMode={inputMode} autoComplete={autoComplete} value={valeur} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        </div>
      </label>
  )
}
