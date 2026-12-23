import './Icone.css'

// L'icône AIRA seule, en haut des écrans de téléphone. En grand (menu) elle se construit ; en petit, ses formes se reposent vite.
const A = ['M8.786 7.021H25.218L23.259 8.979H8.786Z', 'M16.023 8.979H17.981V11.718H16.023Z']
const B = [
  'M12.894 15.631a4.108 4.108 0 1 0 8.216 0a4.108 4.108 0 1 0-8.216 0ZM14.849 15.631a2.153 2.153 0 1 0 4.303 0a2.153 2.153 0 1 0-4.303 0Z',
  'M15.923 15.631a1.077 1.077 0 1 0 2.154 0a1.077 1.077 0 1 0-2.154 0Z',
]
const C = [
  'M9.176 12.108L11.131 10.15V15.631A5.867 5.867 0 0 0 17.002 21.498V23.456A7.826 7.826 0 0 1 9.176 15.631Z',
  'M16.023 19.544H17.981V25.216H16.023Z',
  'M17.002 21.498H22.869V17.585L24.827 15.631V23.456H17.002Z',
]
const D = ['M8.786 25.021H27.172V26.979H6.828Z']
const GUIDES = ['M2 7.02H32', 'M2 15.63H32', 'M2 26.98H32', 'M17 2V32', 'M8.79 2V32', 'M25.22 2V32', 'M4 29.8L29 4.8']
const CERCLES = [4.108, 5.867, 7.826]

const groupe = (nom, traces) => (
  <g className={'logo__' + nom}>{traces.map((d) => <path key={d} d={d} pathLength="1" fillRule="evenodd" />)}</g>
)

export default function Icone({ taille = 40 }) {
  return (
    <svg className={taille >= 64 ? 'logo logo--grand' : 'logo'} viewBox="0 0 34 34" width={taille} height={taille} role="img" aria-label="AIRA">
      <rect width="34" height="34" rx="6.25" fill="#D81E5B" />
      {groupe('a', A)}{groupe('b', B)}{groupe('c', C)}{groupe('d', D)}
      <g className="logo__guides">
        {GUIDES.map((d) => <path key={d} d={d} pathLength="1" />)}
        {CERCLES.map((r) => <circle key={r} cx="17" cy="15.63" r={r} pathLength="1" />)}
      </g>
    </svg>
  )
}
