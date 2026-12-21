import { AVIS } from '../data/preuveSociale.js'
import logoAira from '../assets/svg/logo-aira-d22b11ae.svg'
import './PreuveSociale.css'

// Exemple de démonstration : les entreprises et avis sont fictifs (voir data/preuveSociale.js).
const Logos = ({ cache }) => (
  <div className="preuve__lot" aria-hidden={cache ? 'true' : undefined}>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.500c-5.500 0-9.500 3.200-9.500 7.500 0 2.200 1 3.800 2.600 4.800C8.200 17 7.800 18 7.800 19.200c0 2 1.500 3.200 3.200 3.800-.5 2-1.600 4-3.200 5.500h16.400c-1.600-1.500-2.700-3.500-3.200-5.500 1.700-.6 3.200-1.800 3.200-3.800 0-1.200-.4-2.200-1.300-3.400 1.600-1 2.600-2.600 2.600-4.800 0-4.300-4-7.500-9.500-7.500z" /></svg><span className="preuve__t1">baobab<span className="preuve__leger"> tech</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l11.300 6.500v13L16 29 4.700 22.500v-13z" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinejoin="round" /><path fill="currentColor" d="M16 10.500l5 8.500H11z" /></svg><span className="preuve__t2">TERANGA<span className="preuve__leger preuve__m5"> LABS</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.400" /><path d="M10.500 10.500v11M16 7.500v17M21.500 10.500v11" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" /></svg><span className="preuve__t3">kora</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M21 5v13a6.500 6.500 0 0 1-13 0" stroke="currentColor" strokeWidth="4.600" fill="none" strokeLinecap="round" /><circle cx="9" cy="6" r="2.600" fill="currentColor" /></svg><span className="preuve__t4">Jaaxal</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="8" fill="currentColor" /><path d="M11 22V10l10 12V10" stroke="var(--neutres-fond)" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" /></svg><span className="preuve__t5">nafa<span className="preuve__leger preuve__w4">pay</span></span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M6 21a10 10 0 0 1 20 0z" /><path d="M16 3v4.500M5.500 8.500l3 3M26.500 8.500l-3 3M3 26h26" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" /></svg><span className="preuve__t6">sahel cloud</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="18" width="7" height="10" rx="2" fill="currentColor" /><rect x="12.500" y="11" width="7" height="17" rx="2" fill="currentColor" /><rect x="22" y="4" width="7" height="24" rx="2" fill="currentColor" /></svg><span className="preuve__t7">Liggéey</span></div>
      <div className="preuve__lg"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.500" fill="none" stroke="currentColor" strokeWidth="2.600" /><circle cx="16" cy="16" r="5.500" fill="currentColor" /></svg><span className="preuve__t8">SOLEIL</span></div>
  </div>
)

export default function PreuveSociale({ bureau = false }) {
  return (
    <section className={`preuve${bureau ? ' preuve--bureau' : ''}`} aria-labelledby="preuve-titre">
      <div className="preuve__entete">
        <div className="preuve__texte">
          <div className="preuve__marque">
            <img src={logoAira} alt="" aria-hidden="true" />
            <span className="preuve__sur-titre">ILS NOUS ONT FAIT CONFIANCE</span>
          </div>
          <h2 id="preuve-titre" className="preuve__titre">Des équipes tech qui livrent plus vite.</h2>
          <p className="preuve__intro">Des écrans complets, testés avant le code. Leurs développeurs n’ont plus à deviner.</p>
        </div>
        <div className="preuve__chiffres">
          <div className="preuve__chiffre preuve__chiffre--sombre"><span className="preuve__nombre">5 / 8</span><span className="preuve__legende">structures où les développeurs dessinent eux-mêmes les écrans</span></div>
          <div className="preuve__chiffre preuve__chiffre--rose"><span className="preuve__nombre">6</span><span className="preuve__legende">projets conçus de la recherche au prototype cliquable</span></div>
        </div>
      </div>
      <div className="preuve__defile" role="group" aria-label="Entreprises partenaires (exemples)">
        <div className="preuve__piste"><Logos /><Logos cache /></div>
      </div>
      <div className="preuve__avis">
        {AVIS.map((a) => (
          <article className="preuve__carte" key={a.nom}>
            <div className="preuve__qui">
              <div className={`preuve__avatar preuve__avatar--${a.ton}`}>{a.init}</div>
              <div className="preuve__id"><span className="preuve__nom">{a.nom}</span><span className="preuve__role">{a.role}</span></div>
            </div>
            <p className="preuve__phrase">{a.texte}</p>
            <div className="preuve__visuel" style={{ background: a.fond }}><img src={a.img} alt={a.alt} loading="lazy" /></div>
            <span className="preuve__projet">{a.projet}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
