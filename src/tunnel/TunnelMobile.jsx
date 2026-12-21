import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTunnel } from './TunnelContext.jsx'
import { FeuilleCalcul, FeuilleEnvoi } from './Feuilles.jsx'
import Compteur from './Compteur.jsx'
import { BUDGETS, COMPLEXITES, DELAIS, NBSP, PRESTATIONS, VOLUMES, estimer, fcfa } from './estimation.js'
import { retourSur } from '../retour.js'

const VAGUE = 'M0 10 Q21.4 0 42.75 10 T85.50 10 T128.25 10 T171.00 10 T213.75 10 T256.50 10 T299.25 10 T342.00 10'

// Ordre des écrans du mobile : l'étape 1 et l'étape 3 comptent chacune deux écrans.
const PARCOURS = {
  prestation: { etape: 1, precedent: null, suivant: '/devis/ampleur' },
  ampleur: { etape: 1, precedent: '/devis', suivant: '/devis/existant' },
  existant: { etape: 2, precedent: '/devis/ampleur', suivant: '/devis/budget' },
  budget: { etape: 3, precedent: '/devis/existant', suivant: '/devis/besoin' },
  besoin: { etape: 3, precedent: '/devis/budget', suivant: '/devis/estimation' },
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

function Ecran({ page, titre, sous, children, pied, onRetour, onAide }) {
  const { etape } = PARCOURS[page]
  return (
    <main className="tn tnm">
      <div className="tnm__haut">
        <button type="button" className="tnm__retour" onClick={onRetour}>
          <svg width="10" height="18" viewBox="0 0 10 18" aria-hidden="true"><path d="M8.5 1.5L2 9l6.5 7.5" fill="none" stroke="#1c1220" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Retour
        </button>
        <button type="button" className="tnm__aide" onClick={onAide}>Aide</button>
      </div>
      <header className="tnm__entete">
        <svg aria-hidden="true" className="tnm__vague" viewBox="0 0 342 20" preserveAspectRatio="none">
          <path d={VAGUE} pathLength="100" fill="none" stroke="#e3e3e8" strokeWidth="3" strokeLinecap="round" />
          <path d={VAGUE} pathLength="100" fill="none" stroke="#d81e5b" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${etape * 25} 100`} />
        </svg>
        <p className="tnm__etape">Étape {etape} sur 4</p>
        <h1 className="tnm__titre">{titre}</h1>
        {sous && <p className="tnm__sous">{sous}</p>}
      </header>
      <div className="tnm__corps">{children}</div>
      {pied}
    </main>
  )
}

// Bas de page : fourchette estimative (fond encre) + bouton.
function Pied({ r, libelle, onClick, sansFourchette }) {
  if (sansFourchette) {
    return <div className="tnm__pied tnm__pied--clair"><button type="button" className="tn-bouton" onClick={onClick}>{libelle}</button></div>
  }
  return (
    <div className="tnm__pied" aria-live="polite">
      <p className="tnm__pied-etiquette">Fourchette estimative</p>
      <p className="tnm__pied-montant"><Compteur texte={r.texte} duree={450} />{NBSP}<span>FCFA</span></p>
      <button type="button" className="tn-bouton" onClick={onClick}>{libelle}</button>
    </div>
  )
}

function Existant({ titre, detail, valeur, onChange, note }) {
  return (
    <div className="tnm-existant">
      <div className="tnm-existant__ligne">
        <div className="tnm-existant__texte">
          <div className="tnm-existant__titre">{titre}</div>
          <div className="tnm-existant__detail">{detail}</div>
        </div>
        <div className="tnm-oui-non" role="group" aria-label={titre}>
          <button type="button" aria-pressed={valeur} className={valeur ? 'est-actif' : ''} onClick={() => onChange(true)}>Oui</button>
          <button type="button" aria-pressed={!valeur} className={!valeur ? 'est-actif' : ''} onClick={() => onChange(false)}>Non</button>
        </div>
      </div>
      {!valeur && note && (
        <div className="tnm-note">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.7-3L10.8 3l2.2 2.2-7.6 7.6z" fill="none" stroke="#b8174c" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <span>À concevoir par l’agence – inclus dans le périmètre</span>
        </div>
      )}
    </div>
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
  const { etat, maj } = useTunnel()
  const navigate = useNavigate()
  const [feuille, setFeuille] = useState(null)
  const [lienOuvert, setLienOuvert] = useState(false)
  const fichier = useRef(null)
  const p = PARCOURS[page]
  const r = estimer(etat, p.etape)

  useEffect(() => { setFeuille(null) }, [page])

  const retour = () => (p.precedent ? navigate(p.precedent) : retourSur(navigate))
  const aide = () => navigate('/aide')
  const suite = () => navigate(p.suivant)
  const commun = { page, onRetour: retour, onAide: aide }

  if (page === 'prestation') {
    return (
      <Ecran {...commun} titre="Que souhaitez-vous faire ?" pied={<Pied sansFourchette libelle="Continuer" onClick={suite} />}>
        <div className="tnm-pile tnm-pile--large">
          {PRESTATIONS.map((x) => <Carte key={x.id} serif actif={etat.prestation === x.id} titre={x.nom} detail={x.detail} onClick={() => maj({ prestation: x.id })} />)}
        </div>
      </Ecran>
    )
  }

  if (page === 'ampleur') {
    return (
      <Ecran {...commun} titre="Ampleur du projet." pied={<Pied r={r} libelle="Continuer" onClick={suite} />}>
        <p className="tnm-question">Combien d’écrans, à peu près ?</p>
        <div className="tnm-grille">
          {VOLUMES.map((v) => <Choix key={v.id} actif={etat.volume === v.id} onClick={() => maj({ volume: v.id })}>{v.libelle} écrans</Choix>)}
        </div>
        <div style={{ height: 22 }} />
        <p className="tnm-question">Quelle complexité ?</p>
        <div className="tnm-pile">
          {COMPLEXITES.map((c) => <Carte key={c.id} actif={etat.complexite === c.id} titre={c.nom} detail={c.detail} onClick={() => maj({ complexite: c.id })} />)}
        </div>
      </Ecran>
    )
  }

  if (page === 'existant') {
    return (
      <Ecran {...commun} titre="Qu’avez-vous déjà ?" sous="Trois réponses rapides pour savoir d’où l’on part." pied={<Pied r={r} libelle="Continuer" onClick={suite} />}>
        <div className="tnm-pile tnm-pile--existant">
          <Existant titre="Un logo" detail="Votre identité visuelle" valeur={etat.logo} onChange={(v) => maj({ logo: v })} />
          <Existant titre="Une charte graphique" detail="Couleurs, typos, règles" valeur={etat.charte} onChange={(v) => maj({ charte: v })} note />
          <Existant titre="Un design system" detail="Composants réutilisables" valeur={etat.designSystem} onChange={(v) => maj({ designSystem: v })} note />
        </div>
      </Ecran>
    )
  }

  if (page === 'budget') {
    return (
      <Ecran {...commun} titre="Budget et délais." pied={<Pied r={r} libelle="Continuer" onClick={suite} />}>
        <p className="tnm-question">Budget envisagé</p>
        <div className="tnm-pile tnm-pile--serre">
          {BUDGETS.map((b) => <Choix key={b.id} actif={etat.budget === b.id} onClick={() => maj({ budget: b.id })}>{b.libelle}</Choix>)}
        </div>
        <div style={{ height: 22 }} />
        <p className="tnm-question">Délai souhaité</p>
        <div className="tnm-grille">
          {DELAIS.map((d) => <Choix key={d.id} actif={etat.delai === d.id} onClick={() => maj({ delai: d.id })}>{d.libelle}</Choix>)}
        </div>
        <p className="tnm-aide">Un délai urgent peut entraîner un supplément.</p>
      </Ecran>
    )
  }

  if (page === 'besoin') {
    return (
      <Ecran {...commun} titre="Votre besoin." sous="Quelques lignes suffisent." pied={<Pied r={r} libelle="Voir mon estimation" onClick={suite} />}>
        <div className="tnm-zone">
          <textarea
            className="tnm-zone__texte"
            aria-label="Décrivez votre besoin"
            placeholder="Ex. une application pour suivre nos commandes et nos livraisons, avec un espace pour chaque client."
            value={etat.besoin}
            onChange={(e) => maj({ besoin: e.target.value })}
          />
          {lienOuvert && (
            <input className="tnm-zone__lien" aria-label="Lien de référence" placeholder="Figma, Drive, site existant…" value={etat.lien} onChange={(e) => maj({ lien: e.target.value })} autoFocus />
          )}
          {etat.fichier && <p className="tnm-zone__fichier">Fichier joint : {etat.fichier}</p>}
          <div className="tnm-zone__actions">
            <button type="button" className="tnm-puce" onClick={() => setLienOuvert((o) => !o)}><span aria-hidden="true">+</span>Ajouter un lien</button>
            <button type="button" className="tnm-puce" onClick={() => fichier.current && fichier.current.click()}><span aria-hidden="true">+</span>Un fichier</button>
            <input ref={fichier} type="file" hidden onChange={(e) => maj({ fichier: e.target.files && e.target.files[0] ? e.target.files[0].name : '' })} />
          </div>
        </div>
      </Ecran>
    )
  }

  // estimation
  const nature = `${r.prestation.nom} · ${r.volume.libelle} écrans · ${r.complexite.nom.toLowerCase()}`
  const existant = [etat.logo ? 'Logo fourni' : 'Logo à créer', etat.charte ? 'charte fournie' : 'charte à créer', etat.designSystem ? 'design system fourni' : 'design system à créer'].join(' · ')
  const budgetDelai = `${r.budget.libelle} · ${r.delai.libelle.toLowerCase()}`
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
        <Ligne titre="Existant graphique" detail={existant} onClick={() => navigate('/devis/existant')} />
        <Ligne titre="Budget et délais" detail={budgetDelai} onClick={() => navigate('/devis/budget')} />
        <Ligne titre="Votre besoin" detail={etat.besoin ? etat.besoin : 'Non précisé'} onClick={() => navigate('/devis/besoin')} />
        <Ligne titre="Comment l’estimation est calculée" onClick={() => setFeuille('calcul')} />
      </Ecran>
      {feuille === 'envoi' && <FeuilleEnvoi onFermer={() => setFeuille(null)} />}
      {feuille === 'calcul' && <FeuilleCalcul onFermer={() => setFeuille(null)} />}
    </>
  )
}
