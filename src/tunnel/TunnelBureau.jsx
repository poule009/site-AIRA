import PasDeSouci from './PasDeSouci.jsx'
import { Fragment, useEffect, useState, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MenuBlanc from '../bureau/MenuBlanc.jsx'
import { mesure } from '../bureau/mesure.js'
import { useTunnel, aCreer, avecTests } from './TunnelContext.jsx'
import { FeuilleCalcul, FeuilleEnvoi } from './Feuilles.jsx'
import Compteur from './Compteur.jsx'
import { TAILLE_MAX, TROP_LOURD, garder } from '../devis/pieces.js'
import { AJOUTS, COMPLEXITES, DELAIS, NBSP, PRESTATIONS, VOLUMES, estimer, fcfa, DETAILS_DS } from './estimation.js'

const ETAPES = {
  prestation: { n: 1, label: 'Nature du projet', titre: 'Que voulez-vous ?', retour: '/offres', suivant: '/devis/delai' },
  delai: { n: 2, label: 'Délai et contexte', titre: 'Pour quand ?', retour: '/devis', suivant: '/devis/estimation' },
  estimation: { n: 3, label: 'Récapitulatif', titre: 'Votre estimation.', retour: '/devis/delai', suivant: null },
}

const Coche = () => (
  <svg className="tnb-coche" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#d81e5b" /><path d="M6.2 11.4l3.1 3.1 6.4-6.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

const Option = ({ actif, children, onClick, className = '' }) => (
  <button type="button" aria-pressed={actif} className={`tnb-option ${actif ? 'est-actif' : ''} ${className}`} onClick={onClick}>
    {children}{actif && <Coche />}
  </button>
)

const Question = ({ children }) => <h2 className="tnb-question">{children}</h2>

const Ligne = ({ gauche, droite }) => (
  <div className="tnb-ligne"><span className="tnb-ligne__g">{gauche}</span><span className="tnb-ligne__points" aria-hidden="true" /><span className="tnb-ligne__d">{droite}</span></div>
)

// Le « ticket » : se remplit au fil des étapes.
function Ticket({ r, etape, etat, onCalcul }) {
  const fin = {
    1: 'Elle se précise à chaque étape.',
    2: aCreer(etat) ? 'Les créations demandées entrent dans le périmètre.' : 'Elle se précise à chaque étape.',
    3: 'Estimation indicative. Un devis définitif vous sera transmis après étude de votre demande.',
  }[etape]
  return (
    <aside className="tnb-ticket" aria-label="Votre fourchette">
      <span className="tnb-ticket__ruban" aria-hidden="true" />
      <div className="tnb-ticket__papier">
        <div className="tnb-ticket__marque">AIRA</div>
        <p className="tnb-ticket__sous">Estimation indicative · Étape {etape} sur 3</p>
        <hr className="tnb-ticket__trait" />
        <h2 className="tnb-ticket__titre">Votre fourchette.</h2>
        <div className="tnb-ticket__lignes">
          {etape === 1 ? (
            <>
              <Ligne gauche="Écrans estimés" droite={`≈ ${r.volume.ecrans} écrans`} />
              <Ligne gauche="Complexité" droite={r.complexite.nom.toLowerCase()} />
              <Ligne gauche="Prix par écran" droite={`${fcfa(r.complexite.prix * r.prestation.coef)} / écran`} />
              <Ligne gauche={r.auMinimum ? 'Minimum design system' : 'Base de travail'} droite={fcfa(r.base)} />
              <Ligne gauche="Marge d’estimation" droite="± 15 %" />
            </>
          ) : (
            <>
              <Ligne gauche={r.auMinimum ? 'Minimum design system' : `Écrans · ${r.volume.ecrans} × ${fcfa(r.complexite.prix * r.prestation.coef)}`} droite={fcfa(r.base)} />
              <Ligne gauche="Marge d’estimation" droite="± 15 %" />
              {r.lignes.map((l) => <Ligne key={l.cle} gauche={l.libelle} droite={l.valeur} />)}
            </>
          )}
        </div>
        <hr className="tnb-ticket__trait" />
        <p className="tnb-ticket__etiquette">Fourchette estimative</p>
        <p className="tnb-ticket__montant"><Compteur texte={r.texte} duree={450} />{NBSP}<span>FCFA</span></p>
        <p className="tnb-ticket__fin">{fin}</p>
        {etape === 3 && <button type="button" className="tn-lien" onClick={onCalcul}>Comment l’estimation est calculée</button>}
      </div>
    </aside>
  )
}

export default function TunnelBureau({ page }) {
  const { etat, maj } = useTunnel()
  const navigate = useNavigate()
  const [feuille, setFeuille] = useState(null)
  const [sait, setSait] = useState(true)
  const versAudit = etat.prestation === 'audit' || (etat.prestation === 'refonte' && !sait)
  const e = ETAPES[page]
  const r = estimer(etat, e.n)
  const [haut, setHaut] = useState(110)

  useEffect(() => {
    const m = () => setHaut(Math.round(86 * mesure().echelle))
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  useLayoutEffect(() => { setFeuille(null); window.scrollTo({ top: 0, behavior: 'instant' }) }, [page])

  const continuer = () => (page === 'prestation' && versAudit ? navigate('/audit') : e.suivant ? navigate(e.suivant) : setFeuille('envoi'))
  const libelleBouton = page === 'delai' ? 'Voir mon estimation' : page === 'estimation' ? 'Envoyer ma demande' : page === 'prestation' && etat.prestation === 'refonte' && !sait ? 'Commencer par un audit' : 'Continuer'

  return (
    <div className="tn tnb" style={{ paddingTop: haut }}>
      <MenuBlanc />
      <header className="tnb__entete">
        <div className="tnb__entete-haut">
          <button type="button" className="tnb__retour-haut" onClick={() => navigate(e.retour)}>{e.n === 1 ? '‹ Offres' : '‹ Retour'}</button>
          <p className="tnb__pastille">Demande de devis · Étape {e.n} sur 3</p>
        </div>
        <div className="tnb__entete-bas">
          <h1 className="tnb__titre">{e.titre}</h1>
          <p className="tnb__accroche">Une estimation qui se précise à chaque étape.</p>
        </div>
      </header>

      <main className="tnb__scene">
        <section className="tnb-carte" aria-label={e.label}>
          <span className="tnb-carte__ruban tnb-carte__ruban--a" aria-hidden="true" />
          <span className="tnb-carte__ruban tnb-carte__ruban--b" aria-hidden="true" />
          <div className="tnb-carte__cadre">
            <p className="tnb-etiquette">— Étape {e.n} · {e.label} —</p>

            {page === 'prestation' && (
              <>
                <Question>Que souhaitez-vous faire ?</Question>
                <div className="tnb-grille tnb-grille--2">
                  {PRESTATIONS.map((x, i) => (
                    <Fragment key={x.id}>
                      <Option className="tnb-option--haute" actif={etat.prestation === x.id} onClick={() => maj({ prestation: x.id })}><span className="tnb-option__titre">{x.nom}</span><span className="tnb-option__detail">{x.detail}</span></Option>
                      {i === 1 && etat.prestation === 'refonte' && (
                        <div className="tnb-refonte">
                          <label className="tn-champ tn-champ--site">
                            <span className="tn-champ__libelle">Adresse de votre site actuel <span>(facultatif)</span></span>
                            <input className="tnb-saisie" inputMode="url" placeholder="www.votre-site.sn" value={etat.lien} onChange={(ev) => maj({ lien: ev.target.value })} />
                          </label>
                          <div className="tnb-existant">
                            <div className="tnb-existant__ligne">
                              <div>
                                <h3 className="tnb-existant__titre">Savez-vous quoi changer ?</h3>
                              </div>
                              <div className="tnb-oui-non" role="group" aria-label="Savez-vous quoi changer ?">
                                <button type="button" aria-pressed={sait} className={'tnb-option tnb-option--oui' + (sait ? ' est-actif' : '')} onClick={() => setSait(true)}>Oui</button>
                                <button type="button" aria-pressed={!sait} className={'tnb-option tnb-option--oui' + (!sait ? ' est-actif' : '')} onClick={() => setSait(false)}>Non</button>
                              </div>
                            </div>
                          </div>
                          {!sait && <PasDeSouci />}
                        </div>
                      )}
                    </Fragment>
                  ))}
                </div>
                <Question>{r.dsSeul ? 'Combien d’écrans doit-il couvrir ?' : etat.prestation === 'refonte' ? 'Combien d’écrans à refaire ?' : 'Combien d’écrans, à peu près ?'}</Question>
                <div className="tnb-grille tnb-grille--4">
                  {VOLUMES.map((v) => <Option key={v.id} actif={etat.volume === v.id} onClick={() => maj({ volume: v.id })}>{v.libelle} écrans</Option>)}
                </div>
                <Question>Quelle complexité ?</Question>
                <div className="tnb-grille tnb-grille--3">
                  {COMPLEXITES.map((c) => <Option key={c.id} className="tnb-option--haute" actif={etat.complexite === c.id} onClick={() => maj({ complexite: c.id })}><span className="tnb-option__titre">{c.nom}</span><span className="tnb-option__detail">{r.dsSeul ? `${DETAILS_DS[c.id]}.` : c.detailLong}</span></Option>)}
                </div>
              </>
            )}

            {page === 'delai' && (
              <>
                <Question>Pour quand le souhaitez-vous ?</Question>
                <div className="tnb-grille tnb-grille--4">
                  {DELAIS.map((d) => <Option key={d.id} actif={etat.delai === d.id} onClick={() => maj({ delai: d.id })}>{d.libelle}</Option>)}
                </div>
                <p className="tnb-aide">Un délai urgent ajoute 20{NBSP}%.</p>
                <Question>À créer aussi ? (facultatif)</Question>
                <div className="tnb-grille tnb-grille--3">
                  {[['creerLogo', 'Un logo', AJOUTS.logo], ['creerCharte', 'Une charte graphique', AJOUTS.charte], ['creerDS', 'Un design system', AJOUTS.designSystem]].filter(([k]) => !(r.dsSeul && k === 'creerDS')).map(([k, nom, prix]) => <Option key={k} className="tnb-option--haute" actif={etat[k]} onClick={() => maj({ [k]: !etat[k] })}><span className="tnb-option__titre">{nom}</span><span className="tnb-option__detail">+ {fcfa(prix)} FCFA</span></Option>)}
                </div>
                {!r.dsSeul && (
                  <>
                    <Question>En option (facultatif)</Question>
                    <div className="tnb-grille tnb-grille--3">
                      <Option className="tnb-option--haute" actif={etat.tests} onClick={() => maj({ tests: !etat.tests })}><span className="tnb-option__titre">Tests avec 5 utilisateurs</span><span className="tnb-option__detail">+ {fcfa(AJOUTS.tests)} FCFA</span></Option>
                    </div>
                  </>
                )}
                <Question>Décrivez votre besoin</Question>
                <textarea className="tnb-zone" aria-label="Décrivez votre besoin" rows={3} placeholder={r.dsSeul ? 'Ex. nos écrans n’ont pas tous les mêmes boutons ni les mêmes couleurs.' : etat.prestation === 'refonte' ? 'Ex. les clients ne trouvent pas le bouton pour commander.' : 'Ex. une application web pour suivre nos commandes et nos livraisons, avec un espace pour chaque client.'} value={etat.besoin} onChange={(ev) => maj({ besoin: ev.target.value })} />
                <p className="tnb-facultatif">Cahier des charges ou lien de référence <span>(facultatif)</span></p>
                <div className="tnb-ligne-saisie">
                  <input className="tnb-saisie" aria-label="Lien de référence" placeholder="Coller un lien (Figma, Drive, site existant)" value={etat.lien} onChange={(ev) => maj({ lien: ev.target.value })} />
                  <label className="tnb-fichier">
                    {etat.fichier ? etat.fichier : 'Joindre un fichier'}
                    <input type="file" hidden onChange={(ev) => { const f = ev.target.files?.[0]; if (f && f.size > TAILLE_MAX) { window.alert(TROP_LOURD); ev.target.value = ''; return } if (f) garder('tunnel', f); maj({ fichier: f ? f.name : '' }) }} />
                  </label>
                </div>
              </>
            )}

            {page === 'estimation' && (
              <>
                <h2 className="tnb-titre-serif">Vérifiez votre demande.</h2>
                <Bloc titre="Nature du projet" onModifier={() => navigate('/devis')} lignes={[['Prestation', r.prestation.nom], ...(etat.prestation === 'refonte' && etat.lien ? [['Site actuel', etat.lien]] : []), ['Volume', `${r.volume.libelle} écrans`], ['Complexité', r.complexite.nom]]} />
                <Bloc dernier titre="Délai, options et contexte" onModifier={() => navigate('/devis/delai')} lignes={[['Délai', r.delai.libelle], ['À créer aussi', aCreer(etat) || 'Rien'], ...(avecTests(etat) ? [['En option', 'Tests avec 5 utilisateurs']] : []), ['Besoin', etat.besoin || 'Non précisé'], ['Pièce jointe', etat.fichier || (etat.lien ? 'Lien joint' : 'Aucune')]]} />
              </>
            )}

            <div className="tnb-pied">
              <button type="button" className="tnb-retour" onClick={() => navigate(e.retour)}>‹ Retour</button>
              <button type="button" className={'tn-bouton tnb-continuer' + (page === 'prestation' ? '' : ' tnb-continuer--large')} onClick={continuer}>{libelleBouton}</button>
            </div>
          </div>
        </section>

        <Ticket r={r} etape={e.n} etat={etat} onCalcul={() => setFeuille('calcul')} />
      </main>

      {feuille === 'envoi' && <FeuilleEnvoi onFermer={() => setFeuille(null)} />}
      {feuille === 'calcul' && <FeuilleCalcul onFermer={() => setFeuille(null)} />}
    </div>
  )
}

function Bloc({ titre, lignes, onModifier, dernier }) {
  return (
    <div className={'tnb-bloc' + (dernier ? ' tnb-bloc--dernier' : '')}>
      <div className="tnb-bloc__haut"><span className="tnb-bloc__titre">{titre}</span><button type="button" className="tnb-bloc__modifier" onClick={onModifier}>Modifier</button></div>
      {lignes.map(([a, b]) => <div className="tnb-bloc__ligne" key={a}><span>{a}</span><span>{b}</span></div>)}
    </div>
  )
}
