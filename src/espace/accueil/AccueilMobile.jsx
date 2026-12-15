import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import trait from '../../assets/svg/trait-manuscrit-66081707.svg'
import { Coordonnees, Echanges, ListeChrono, NouvelleDemande, Stepper, telecharger } from './Blocs.jsx'
import { chronologie, documents, ETATS, etatCanon, MONTANT, PDF } from './donnees.js'

function Feuille({ titre, onFermer, children }) {
  useEffect(() => {
    const t = (ev) => { if (ev.key === 'Escape') onFermer() }
    window.addEventListener('keydown', t)
    return () => window.removeEventListener('keydown', t)
  }, [onFermer])
  return (
    <div className="acc-f" role="dialog" aria-modal="true" aria-label={titre}>
      <button type="button" className="acc-f__voile" aria-label="Fermer la fenêtre" onClick={onFermer} />
      <div className="acc-f__fenetre">
        <div className="acc-f__poignee" />
        <h3 className="acc-f__titre">{titre}</h3>
        {children}
        <button type="button" className="acc-bouton acc-bouton--contour" onClick={onFermer}>Fermer</button>
      </div>
    </div>
  )
}

const PASTILLE = {
  devis: ['À répondre', 'rose'], acompte: ['Acompte à payer', 'rose'], maquettes: ['Acompte reçu', 'ok'], prototype: ['Acompte reçu', 'ok'],
  solde: ['Solde à payer', 'rose'], termine: ['Tout réglé', 'ok'], refuse: ['Refusé', 'gris'], nouveau: ['Pas encore de devis', 'gris'],
}

export default function AccueilMobile({ etat: brut, ouvrir, agir }) {
  const navigate = useNavigate()
  const [feuille, setFeuille] = useState(null)
  const etat = etatCanon(brut)
  const e = ETATS[etat]
  const fermer = () => setFeuille(null)
  const items = chronologie(etat)
  const courant = items.find((i) => i.etat === 'cours') || items[0]
  const docs = documents(etat)
  const [pTexte, pTon] = PASTILLE[etat]

  const lien = (cle) => {
    if (PDF[cle] && cle !== 'devis') return telecharger(PDF[cle])
    fermer()
    if (cle === 'devis') ouvrir('devis')
    else if (cle === 'proto') navigate('/projet/prototype/ecrans')
    else if (cle === 'docs') ouvrir('documents')
    else if (cle === 'acompte') agir('Payer l’acompte')
    else if (cle === 'solde') agir('Régler le solde')
  }
  const demande = (k) => {
    fermer()
    if (k === 'audit') navigate('/audit')
    else if (k === 'modifier' && (etat === 'devis' || etat === 'acompte')) ouvrir('modifier')
    else navigate('/devis')
  }

  return (
    <main className="acc-m">
      <div className="acc-m__titre">
        <h2>Mon espace.</h2>
        <img src={trait} alt="" aria-hidden="true" />
      </div>
      <div className="acc-m__zone">
        <div className="acc-m__projet">
          <div className="acc-m__lib">Votre projet {['devis', 'acompte', 'maquettes', 'prototype', 'solde'].includes(etat) && <span className="acc-pastille acc-pastille--rose" style={{ fontSize: 12, padding: '4px 10px' }}>À faire maintenant</span>}</div>
          <h3>{e.titre}</h3>
          <Stepper etape={e.etape} onClick={() => setFeuille('chrono')} />
          {e.suite && <p className="acc-m__suite">{e.suite}</p>}
          <p className="acc-m__message">{e.message}</p>
          <button type="button" className="acc-bouton acc-bouton--rose" onClick={() => agir(e.cta)}>{e.cta}</button>
        </div>

        <div className="acc-m__grille">
          <button type="button" className="acc-m__tuile" onClick={() => setFeuille('chrono')}>
            <span className="acc-m__lt">Chronologie</span>
            <span className="acc-m__tx">{courant ? courant.titre : 'Votre projet commence ici'}</span>
            <span className="acc-m__sx">{courant ? courant.sous : 'Dès votre première demande'}</span>
            {e.etape > 0 && <span className="acc-m__bas acc-m__pts">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={e.etape === 5 || n < e.etape ? '' : n === e.etape ? 'c' : 'a'} />)}</span>}
          </button>
          <button type="button" className="acc-m__tuile" onClick={() => setFeuille('ech')}>
            <span className="acc-m__lt">Échanges</span>
            <span className="acc-m__tx">Écrire à l’équipe</span>
            <span className="acc-m__sx">Questions, retouches, réponses</span>
          </button>
          <button type="button" className="acc-m__tuile" onClick={() => ouvrir('devis')}>
            <span className="acc-m__lt">Paiements</span>
            {etat !== 'nouveau' && <span className="acc-m__montant">{MONTANT} <small>FCFA</small></span>}
            <span className="acc-m__bas"><span className={`acc-pastille acc-pastille--${pTon}`} style={{ fontSize: 12 }}>{pTexte}</span></span>
          </button>
          <button type="button" className="acc-m__tuile" onClick={() => ouvrir('documents')}>
            <span className="acc-m__lt">Documents</span>
            <span className="acc-m__feuilles"><i /><i /></span>
            <span className="acc-m__tx acc-m__bas" style={{ marginTop: 'auto' }}>{docs.length ? 'Devis, reçus et maquettes' : 'Rien à lire pour le moment'}</span>
          </button>
          <button type="button" className="acc-m__tuile acc-m__tuile--large acc-m__tuile--sombre" onClick={() => setFeuille('new')}>
            <span>
              <span className="acc-m__serif">Lancer une nouvelle demande</span>
              <span className="acc-m__lt" style={{ display: 'block', marginTop: 6 }}>Audit, devis ou modification</span>
            </span>
            <span className="acc-m__plus" aria-hidden="true">+</span>
          </button>
          <button type="button" className="acc-m__tuile acc-m__tuile--large" onClick={() => setFeuille('coord')}>
            <span>
              <span className="acc-m__lt" style={{ display: 'block' }}>Mes coordonnées</span>
              <span className="acc-m__gras">Numéro ou e-mail de suivi</span>
            </span>
            <span style={{ fontSize: 22, color: 'var(--neutres-texte-secondaire)' }} aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      {feuille === 'chrono' && <Feuille titre="Chronologie du projet" onFermer={fermer}><ListeChrono etat={etat} agir={lien} /></Feuille>}
      {feuille === 'ech' && (
        <Feuille titre="Échanges avec l’équipe" onFermer={fermer}>
          <Echanges message={e.message} tout />
          <button type="button" className="acc-lien" style={{ marginTop: 14 }} onClick={() => { fermer(); ouvrir('aide') }}>Préférez-vous WhatsApp ?</button>
        </Feuille>
      )}
      {feuille === 'new' && <Feuille titre="Nouvelle demande" onFermer={fermer}><p className="acc-vide" style={{ margin: '-8px 0 16px' }}>Vos coordonnées sont déjà connues.</p><NouvelleDemande agir={demande} sombre sansModifier={etat === 'nouveau' || etat === 'refuse'} /></Feuille>}
      {feuille === 'coord' && <Feuille titre="Mes coordonnées" onFermer={fermer}><Coordonnees /></Feuille>}
    </main>
  )
}
