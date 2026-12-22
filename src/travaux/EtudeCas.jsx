import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ETUDES, ORDRE } from './etudes.js'
import './etude-cas.css'

// Un détail d'écran agrandi : [x, y, largeur, hauteur] en pixels de l'image d'origine.
function Detail({ image, zone, nom }) {
  const [x, y, l, h] = zone
  const [src, L] = image
  return (
    <div className="cas__detail" style={{ aspectRatio: l + ' / ' + h }} role="img" aria-label={'Détail : ' + nom}>
      <img src={src} alt="" style={{ width: (L / l) * 100 + '%', transform: `translate(${(-x / L) * 100}%, ${(-y / image[2]) * 100}%)` }} />
    </div>
  )
}

const Sur = ({ children }) => <p className="cas__sur">{children}</p>

// La couleur du haut de page se prolonge derrière l'en-tête tant qu'on n'a pas défilé.
function useEnTeteTeinte(couleur) {
  useEffect(() => {
    const entete = document.querySelector('[data-site-header]')
    if (!entete) return undefined
    const teindre = () => { entete.style.background = window.scrollY < 8 ? couleur : '' }
    teindre()
    entete.style.transition = 'background-color .25s ease'
    window.addEventListener('scroll', teindre, { passive: true })
    return () => {
      window.removeEventListener('scroll', teindre)
      entete.style.background = ''
      entete.style.transition = ''
    }
  }, [couleur])
}

export default function EtudeCas({ cle }) {
  const e = ETUDES[cle]
  useEnTeteTeinte(e.teinte)
  const i = ORDRE.indexOf(cle)
  const avant = ETUDES[ORDRE[(i + ORDRE.length - 1) % ORDRE.length]]
  const apres = ETUDES[ORDRE[(i + 1) % ORDRE.length]]
  return (
    <main className="cas">
      <div className="cas__haut" style={{ background: e.teinte }}>
        <h1>{e.nom}</h1>
        <p>{e.accroche}</p>
        {e.site ? (
          <div className="cas__site"><img src={e.hero[0][0]} alt={'Accueil du site ' + e.nom} /></div>
        ) : (
          <div className="cas__duo">
            <img src={e.hero[0][0]} alt={'Écran ' + e.nom} />
            <img src={e.hero[1][0]} alt={'Écran ' + e.nom} />
          </div>
        )}
      </div>

      <section className="cas__bloc">
        <Sur>Le projet</Sur>
        <h2 className="cas__intro">{e.projet}</h2>
        <dl className="cas__fiche">
          {e.fiche.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
      </section>

      <section className="cas__bande">
        <Sur>Le défi</Sur>
        <h2>{e.defi[0]}</h2>
        <p>{e.defi[1]}</p>
      </section>

      <section className={e.site ? "cas__parcours cas__parcours--site" : "cas__parcours"}>
        <div className="cas__marge">
          <Sur>Le parcours</Sur>
          <h2>{e.parcours[0]}</h2>
        </div>
        <ol>
          {e.parcours[1].map(([nom, image, zone], n) => (
            <li key={nom}>
              {zone ? <Detail image={image} zone={zone} nom={nom} /> : <img className="cas__vignette" src={image[0]} alt="" />}
              <span>{'Étape ' + (n + 1)}</span>
              <strong>{nom}</strong>
            </li>
          ))}
        </ol>
      </section>

      {e.ecrans.map((s) => (
        <section className="cas__ecran" key={s.titre}>
          <div className="cas__marge">
            <Sur>{s.sur}</Sur>
            <h2>{s.titre}</h2>
            {s.texte && <p>{s.texte}</p>}
          </div>
          {s.image && (
            <div className={e.site ? 'cas__scene cas__scene--site' : 'cas__scene'} style={{ background: s.fond }}>
              <img src={s.image[0]} alt={s.sur} />
            </div>
          )}
          {s.details && (
            <div className="cas__marge">
              {s.details.map(([zone, titre, texte, image]) => (
                <div className="cas__zoom" key={titre}>
                  <Detail image={image || s.image} zone={zone} nom={titre} />
                  <h3>{titre}</h3>
                  <p>{texte}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      <section className="cas__bloc">
        <Sur>Le système visuel</Sur>
        <h2>{e.couleurs[0]}</h2>
        <ul className="cas__teintes">
          {e.couleurs[1].map(([fond, nom, usage, clair]) => (
            <li key={fond} className={clair ? 'cas__teinte--foncee' : undefined} style={{ background: fond }}><strong>{nom}</strong><span>{usage}</span></li>
          ))}
        </ul>
      </section>

      <section className="cas__bande">
        <Sur>Le résultat</Sur>
        <h2>{e.resultat[0]}</h2>
        <p>{e.resultat[1]}</p>
      </section>

      <div className="cas__action">
        <Link to="/devis">Demander un devis</Link>
      </div>

      <nav className="cas__suite" aria-label="Autres projets">
        <p>Projet suivant</p>
        <Link className="cas__suivant" to={'/travaux/' + apres.slug}>
          <strong>{apres.nom}</strong>
          <span style={{ background: apres.teinte }}><img src={apres.hero[0][0]} alt="" /></span>
        </Link>
        <div>
          <Link to={'/travaux/' + avant.slug}>Précédent</Link>
          <Link to="/travaux">Tous les travaux</Link>
        </div>
      </nav>
    </main>
  )
}
