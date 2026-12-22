import logo from '../assets/svg/logo-aira-d22b11ae.svg'

// L'icône AIRA seule, à la place du nom en haut des écrans de téléphone.
export default function Icone() {
  return <img src={logo} alt="AIRA" width="40" height="40" style={{ display: 'block', flexShrink: 0 }} />
}
