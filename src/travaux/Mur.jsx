import { Link } from 'react-router-dom'
import img067f4c from '../assets/img/067f4cf2cb.webp'
import img1674f3 from '../assets/img/1674f3053d.webp'
import img19bfd5 from '../assets/img/19bfd5481f.webp'
import img27efb4 from '../assets/img/27efb4bfa9.webp'
import img32a078 from '../assets/img/32a078127b.webp'
import img376860 from '../assets/img/3768609ee9.webp'
import img7e18b1 from '../assets/img/7e18b13813.webp'
import img8fea62 from '../assets/img/8fea62dd96.webp'
import imga1499c from '../assets/img/a1499c79f3.webp'
import imge1ec4a from '../assets/img/e1ec4af1f9.webp'
import imgff7442 from '../assets/img/ff7442b3f1.webp'
import { TYPES, retenu } from './projets.js'
import '../pages/Travaux.css' // les visuels sont les mêmes que sur téléphone
import './mur.css'

export const PROJETS = [
  { cle: 'jang', slug: 'jang-ia', nom: 'Jàng IA', genre: 'Application', visuel: 1, ecrans: [['jang-parler-1', img27efb4], ['jang-carte-1', img376860], ['jang-cours-1', imgff7442]] },
  { cle: 'ker', slug: 'ker', nom: 'Kër', genre: 'Concept UI', visuel: 2, ecrans: [['ker-bienvenue-1', img7e18b1], ['ker-produit-1', img8fea62]] },
  { cle: 'wer', slug: 'wer', nom: 'Wér', genre: 'Site web', visuel: 3, ecrans: [['werd-1', img067f4c]] },
  { cle: 'yoon', slug: 'yoon', nom: 'Yoon', genre: 'Application', visuel: 4, ecrans: [['yoon1-1', img32a078], ['yoon2-1', imga1499c]] },
  { cle: 'ndawal', slug: 'ndawal', nom: 'Ndawal', genre: 'Site web', visuel: 5, ecrans: [['ndawald-1', img19bfd5]] },
  { cle: 'natt', slug: 'natt', nom: 'Natt', genre: 'Application', visuel: 6, ecrans: [['natt1-1', imge1ec4a], ['natt2-1', img1674f3]] },
]

export default function Mur({ choix }) {
  const choisis = PROJETS.filter((p) => retenu(choix, TYPES[p.cle]))
  const autres = PROJETS.filter((p) => !retenu(choix, TYPES[p.cle]))
  // le désordre dépend de la place occupée, pas du projet
  const rang = (p) => (choisis.includes(p) ? choisis.indexOf(p) : choisis.length + autres.indexOf(p))
  return (
    <div className="mur">
      {PROJETS.map((p) => {
        const gris = autres.includes(p)
        return (
          <Link key={p.cle} to={'/travaux/' + p.slug} className={'mur__tirage mur__tirage--' + (rang(p) % 6)} style={{ order: rang(p) + (gris ? 10 : 0) }} data-carte data-gris={gris || undefined}>
            <div className={'travaux__visuels-' + p.visuel}>
              {p.ecrans.map(([nom, src]) => <img key={nom} className={'travaux__ecran-' + nom} src={src} alt={'Écran ' + p.nom} />)}
            </div>
            <div className="mur__legende">
              <h3>{p.nom}</h3>
              <span>{'N°0' + (PROJETS.indexOf(p) + 1) + ' · ' + p.genre}</span>
            </div>
            <span className="mur__voir">Voir le projet</span>
          </Link>
        )
      })}
      {autres.length > 0 && <p className="mur__autres" style={{ order: 9 }}>Les autres projets</p>}
    </div>
  )
}
