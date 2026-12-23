import { MenuFixe } from './interactions.jsx'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ConnEmail from './espace/ConnEmail.jsx'
import ConnCode from './espace/ConnCode.jsx'
import ConnCodeIncorrect from './espace/ConnCodeIncorrect.jsx'
import ConnCodeRenvoye from './espace/ConnCodeRenvoye.jsx'
import ConnLienExpire from './espace/ConnLienExpire.jsx'
import ConnAide from './espace/ConnAide.jsx'
import ConnWhatsappOuvre from './espace/ConnWhatsappOuvre.jsx'
import { connexionSaisie, connexionCode } from './espaceInter.jsx'

const EmailDyn = connexionSaisie(ConnEmail, 'email')
const CodeDyn = connexionCode(ConnCode)
const CodeIncorrectDyn = connexionCode(ConnCodeIncorrect)
const CodeRenvoyeDyn = connexionCode(ConnCodeRenvoye)

// Le code part par e-mail : l'ancienne page WhatsApp renvoie vers la page e-mail.
function Saisie() {
  const { state } = useLocation()
  return <Navigate to="/connexion/email" replace state={state} />
}

export default function ConnexionBureau() {
  return (
    <MenuFixe>
    <Routes>
      <Route index element={<Saisie />} />
      <Route path="email" element={<EmailDyn />} />
      <Route path="code" element={<CodeDyn />} />
      <Route path="code-incorrect" element={<CodeIncorrectDyn />} />
      <Route path="code-renvoye" element={<CodeRenvoyeDyn />} />
      <Route path="lien-expire" element={<ConnLienExpire />} />
      <Route path="aide" element={<ConnAide />} />
      <Route path="whatsapp-ouvre" element={<ConnWhatsappOuvre />} />
    </Routes>
    </MenuFixe>
  )
}
