import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { urlWhatsApp } from '../devis/whatsapp.js'
import Aira from './Aira.jsx'
import * as C from './cerveau.js'

const petit = () => window.matchMedia('(max-width: 699px)').matches

// Sur les pages publiques : la discussion reste quand on change de page.
export default function AiraPublic() {
  const navigate = useNavigate()
  const [ouvert, setOuvert] = useState(false)
  const [place, setPlace] = useState(() => (petit() ? 'plein' : 'flottant'))
  useEffect(() => {
    const m = () => setPlace(petit() ? 'plein' : 'flottant')
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  // en bas de page, le bouton monte pour ne pas cacher les liens du pied de page
  const [enBas, setEnBas] = useState(false)
  useEffect(() => {
    const m = () => setEnBas(window.scrollY > 0 && window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 80)
    window.addEventListener('scroll', m, { passive: true })
    return () => window.removeEventListener('scroll', m)
  }, [])
  return (
    <Aira genre="client" classe={enBas ? 'aa-public aa-haut' : 'aa-public'} place={place} sous="Assistante d’AIRA, une IA" ouvert={ouvert} setOuvert={setOuvert}
      accueil={C.ACCUEIL_PUBLIC} puces={C.PUCES_PUBLIC} repondre={C.repondrePublic}
      suite={(m) => (
        <>
          {m.devis && <button type="button" className="aa-action aa-forte" onClick={() => { setOuvert(false); navigate('/devis') }}>Démarrer mon projet</button>}
          {m.humain && <a className="aa-action aa-forte" href={urlWhatsApp('Bonjour AIRA, j’ai une question.')} target="_blank" rel="noreferrer">Écrire à AIRA sur WhatsApp</a>}
        </>
      )} />
  )
}
