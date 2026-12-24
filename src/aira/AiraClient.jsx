import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import Aira from './Aira.jsx'
import * as C from './cerveau.js'

const PAGES = { devis: 'Voir mon devis', maquettes: 'Voir mes maquettes', solde: 'Payer le solde' }

export default function AiraClient({ d, dossiers, bureau, wa }) {
  const navigate = useNavigate()
  const [ouvert, setOuvertBrut] = useState(false)
  const setOuvert = useCallback((v) => setOuvertBrut(v), [])
  const aller = (page) => { if (!bureau) setOuvert(false); navigate(`/mon-espace/${page}?d=${d.id}`) }
  return (
    <Aira genre="client" place={bureau ? 'flottant' : 'plein'} sous="Assistante d’AIRA, une IA" ouvert={ouvert} setOuvert={setOuvert}
      accueil={C.accueilClient(d)}
      puces={C.PUCES_CLIENT.map((p) => ({ q: p.q, r: () => p.r(d) }))}
      repondre={(q, fil) => C.repondreClient(q, fil, d, dossiers)}
      suite={(m) => (
        <>
          {/* le bouton n'apparaît que si le dossier en est encore à cette étape */}
          {m.page && d && C.accueilClient(d).page === m.page && <button type="button" className="aa-action aa-forte" onClick={() => aller(m.page)}>{PAGES[m.page]}</button>}
          {m.humain && <a className="aa-action aa-forte" href={wa || urlWhatsApp('Bonjour AIRA, j’ai une question.')} target="_blank" rel="noreferrer">Écrire à AIRA sur WhatsApp</a>}
        </>
      )} />
  )
}
