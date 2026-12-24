import PasDeSouci from './PasDeSouci.jsx'
import { Fragment, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTunnel, aCreer, avecTests } from './TunnelContext.jsx'
import { FeuilleCalcul, FeuilleEnvoi } from './Feuilles.jsx'
import Compteur from './Compteur.jsx'
import BarreTunnel from './BarreTunnel.jsx'
import Besoin, { Vocaux } from './Besoin.jsx'
import { AJOUTS, COMPLEXITES, DELAIS, NBSP, PRESTATIONS, VOLUMES, estimer, fcfa, DETAILS_DS } from './estimation.js'
import { retourSur } from '../retour.js'

// Ordre des écrans du mobile : l'étape 1 et l'étape 3 comptent chacune deux écrans.
const PARCOURS = {
  prestation: { etape: 1, precedent: null, suivant: '/devis/ampleur' },
  ampleur: { etape: 1, precedent: '/devis', suivant: '/devis/delai' },
  delai: { etape: 2, precedent: '/devis/ampleur', suivant: '/devis/besoin' },
  besoin: { etape: 3, precedent: '/devis/delai', suivant: '/devis/estimation' },
  estimation: { etape: 4, precedent: '/devis/besoin', suivant: null },
}

const Pastille = ({ actif }) => (
  <span className="tnm-pastille" aria-hidden="true">
    {actif ? (
      <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="#1c1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ) : '+'}
  </span>
)

function Carte({ actif, titre, detail, serif, onClick }) {
  return (
    <button type="button" aria-pressed={actif} className={'tnm-carte' + (actif ? ' est-actif' : '') + (serif ? ' tnm-carte--serif' : '')} onClick={onClick}>
      <span className="tnm-carte__texte">
        <span className="tnm-carte__titre">{titre}</span>
        <span className="tnm-carte__detail">{detail}</span>
      </span>
      <Pastille actif={actif} />
    </button>
  )
}

const Choix = ({ actif, children, onClick }) => (
  <button type="button" aria-pressed={actif} className={'tnm-choix' + (actif ? ' est-actif' : '')} onClick={onClick}>{children}</button>
)

function Ecran({ page, titre, sous, plein, children, pied, onRetour, onAide }) {
  return (
    <main className={'tn tnm' + (plein ? ' tnm--plein' : '')}>
      <BarreTunnel etape={PARCOURS[page].etape} onRetour={onRetour} onAide={onAide} />
      <header className="tnm__entete">
        <h1 className="tnm__titre">{titre}</h1>
        {sous && <p className="tnm__sous">{sous}</p>}
      </header>
      <div className="tnm__corps">{children}</div>
      {pied}
    </main>
  )
}

const Prix = ({ r }) => (
  <p className="tnm__prix" aria-live="polite">Estimation : <b><Compteur texte={r.texte} duree={450} />{NBSP}FCFA</b></p>
)

// Bas de page : la fourchette (quand elle existe déjà) puis le bouton.
function Pied({ r, libelle, onClick, sansFourchette }) {
  return (
    <div className="tnm__pied">
      {!sansFourchette && <Prix r={r} />}
      <button type="button" className="tn-bouton" onClick={onClick}>{libelle}</button>
    </div>
  )
}

function Sait({ valeur, onChange }) {
  return (
    <>
    <div className="tnm-existant">
      <div className="tnm-existant__ligne">
        <div className="tnm-existant__texte"><div className="tnm-sait">Savez-vous quoi changer{'\u00a0'}?</div></div>
        <div className="tnm-oui-non" role="group" aria-label="Savez-vous quoi changer ?">
          <button type="button" aria-pressed={valeur} className={valeur ? 'est-actif' : ''} onClick={() => onChange(true)}>Oui</button>
          <button type="button" aria-pressed={!valeur} className={!valeur ? 'est-actif' : ''} onClick={() => onChange(false)}>Non</button>
        </div>
      </div>
    </div>
    {!valeur && <PasDeSouci />}
    </>
  )
}

function SiteActuel({ valeur, onChange }) {
  return (
    <label className="tn-champ tn-champ--site">
      <span className="tn-champ__libelle">Adresse de votre site actuel <span>(facultatif)</span></span>
      <input className="tn-champ__saisie" inputMode="url" placeholder="www.votre-site.sn" value={valeur} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

const Fleche = () => (
  <svg width="10" height="18" viewBox="0 0 10 18" aria-hidden="true" style={{ flexShrink: 0 }}><path d="M1.5 1.5L8 9l-6.5 7.5" fill="none" stroke="#1c1220" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function Ligne({ titre, detail, onClick }) {
  return (
    <button type="button" className="tnm-ligne" onClick={onClick}>
      <span className="tnm-ligne__texte">
        <span className="tnm-ligne__titre">{titre}</span>
        {detail && <span className="tnm-ligne__detail">{detail}</span>}
      </span>
      <Fleche />
    </button>
  )
}

export default function TunnelMobile({ page }) {
  const { etat, maj, vocaux } = useTunnel()
  const navigate = useNavigate()
  const [feuille, setFeuille] = useState(null)
  const [sait, setSait] = useState(true)
  const versAudit = etat.prestation === 'audit' || (etat.prestation === 'refonte' && !sait)
  const p = PARCOURS[page]
  const r = estimer(etat, p.etape)

  useEffect(() => { setFeuille(null) }, [page])

  const retour = () => (p.precedent ? navigate(p.precedent) : retourSur(navigate))
  const aide = () => navigate('/aide')
  const suite = () => navigate(page === 'prestation' && versAudit ? '/audit' : p.suivant)
  const commun = { page, onRetour: retour, onAide: aide }

  if (page === 'prestation') {
    return (
      <Ecran {...commun} titre="Que souhaitez-vous faire ?" pied={<Pied sansFourchette libelle={etat.prestation === 'refonte' && !sait ? 'Commencer par un audit' : 'Continuer'} onClick={suite} />}>
        <div className="tnm-pile tnm-pile--large">
          {PRESTATIONS.map((x) => (
            <Fragment key={x.id}>
              <Carte serif actif={etat.prestation === x.id} titre={x.nom} detail={x.detail} onClick={() => maj({ prestation: x.id })} />
              {x.id === 'refonte' && etat.prestation === 'refonte' && (
                <div className="tnm-refonte">
                  <SiteActuel valeur={etat.lien} onChange={(v) => maj({ lien: v })} />
                  <Sait valeur={sait} onChange={setSait} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </Ecran>
    )
  }

  if (page === 'ampleur') {
    return (
      <Ecran {...commun} titre={r.dsSeul ? 'Votre design system.' : etat.prestation === 'refonte' ? 'Ce qu’on refait.' : 'Ampleur du projet.'} pied={<Pied r={r} libelle="Continuer" onClick={suite} />}>
        <p className="tnm-question">{r.dsSeul ? 'Combien d’écrans doit-il couvrir ?' : etat.prestation === 'refonte' ? 'Combien d’écrans à refaire ?' : 'Combien d’écrans, à peu près ?'}</p>
        <div className="tnm-grille">
          {VOLUMES.map((v) => <Choix key={v.id} actif={etat.volume === v.id} onClick={() => maj({ volume: v.id })}>{v.libelle} écrans</Choix>)}
        </div>
        <div style={{ height: 22 }} />
        <p className="tnm-question">Quelle complexité ?</p>
        <div className="tnm-pile">
          {COMPLEXITES.map((c) => <Carte key={c.id} actif={etat.complexite === c.id} titre={c.nom} detail={r.dsSeul ? DETAILS_DS[c.id] : c.detail} onClick={() => maj({ complexite: c.id })} />)}
        </div>
      </Ecran>
    )
  }

  if (page === 'delai') {
    const plus = [['creerLogo', 'Un logo', AJOUTS.logo], ['creerCharte', 'Une charte graphique', AJOUTS.charte], ['creerDS', 'Un design system', AJOUTS.designSystem]].filter(([k]) => !(r.dsSeul && k === 'creerDS'))
    return (
      <Ecran {...commun} titre="Pour quand ?" pied={<Pied r={r} libelle="Continuer" onClick={suite} />}>
        <p className="tnm-question">Délai souhaité</p>
        <div className="tnm-grille">
          {DELAIS.map((d) => <Choix key={d.id} actif={etat.delai === d.id} onClick={() => maj({ delai: d.id })}>{d.libelle}</Choix>)}
        </div>
        <p className="tnm-aide">Un délai urgent ajoute 20{NBSP}%.</p>
        <div style={{ height: 32 }} />
        <p className="tnm-question">À créer aussi ? <span className="tnm-facultatif">(facultatif)</span></p>
        <div className="tnm-pile">
          {plus.map(([k, nom, prix]) => <Carte key={k} actif={etat[k]} titre={nom} detail={`+ ${fcfa(prix)} FCFA`} onClick={() => maj({ [k]: !etat[k] })} />)}
        </div>
        {!r.dsSeul && (
          <>
            <div style={{ height: 32 }} />
            <p className="tnm-question">En option <span className="tnm-facultatif">(facultatif)</span></p>
            <div className="tnm-pile">
              <Carte actif={etat.tests} titre="Tests avec 5 utilisateurs" detail={`+ ${fcfa(AJOUTS.tests)} FCFA`} onClick={() => maj({ tests: !etat.tests })} />
            </div>
          </>
        )}
      </Ecran>
    )
  }

  if (page === 'besoin') {
    return (
      <Ecran {...commun} plein titre={etat.prestation === 'refonte' ? 'Qu’est-ce qui ne va pas ?' : 'Votre besoin.'}>
        <Besoin prix={<Prix r={r} />} onContinuer={suite} />
      </Ecran>
    )
  }

  // estimation
  const nature = `${r.prestation.nom} · ${r.volume.libelle} écrans · ${r.complexite.nom.toLowerCase()}` + (etat.prestation === 'refonte' && etat.lien ? ` · ${etat.lien}` : '')
  const existant = aCreer(etat) ? `À créer : ${aCreer(etat)}` : 'Rien à créer'
  return (
    <>
      <Ecran {...commun} titre="Votre estimation." pied={<Pied r={r} libelle="Envoyer ma demande" onClick={() => setFeuille('envoi')} sansFourchette />}>
        <div className="tnm-carte-prix">
          <p className="tnm-carte-prix__etiquette">Fourchette estimative</p>
          <div className="tnm-carte-prix__montant">
            <svg aria-hidden="true" viewBox="0 0 330 62" preserveAspectRatio="none"><ellipse cx="165" cy="31" rx="160" ry="25" fill="none" stroke="#d81e5b" strokeWidth="2.2" transform="rotate(-1.5 165 31)" /></svg>
            <span className="tnm-carte-prix__chiffres"><Compteur texte={r.texte} depuis0 /></span>{' '}<span className="tnm-carte-prix__devise">FCFA</span>
          </div>
          <p className="tnm-carte-prix__note">Estimation indicative. Un devis définitif vous sera transmis après étude de votre demande.</p>
        </div>
        <div style={{ height: 8 }} />
        <Ligne titre="Nature du projet" detail={nature} onClick={() => navigate('/devis')} />
        <Ligne titre="Délai et options" detail={`${r.delai.libelle} · ${existant.toLowerCase()}` + (avecTests(etat) ? ' · avec tests' : '')} onClick={() => navigate('/devis/delai')} />
        <Ligne titre="Votre besoin" detail={etat.besoin || (vocaux.length ? 'Message vocal' : 'Non précisé')} onClick={() => navigate('/devis/besoin')} />
        <div className="tnm__vocaux"><Vocaux /></div>
        <Ligne titre="Comment l’estimation est calculée" onClick={() => setFeuille('calcul')} />
      </Ecran>
      {feuille === 'envoi' && <FeuilleEnvoi onFermer={() => setFeuille(null)} />}
      {feuille === 'calcul' && <FeuilleCalcul onFermer={() => setFeuille(null)} />}
    </>
  )
}
