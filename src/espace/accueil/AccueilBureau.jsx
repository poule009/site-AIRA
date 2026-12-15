import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Bureau from '../../bureau/Bureau.jsx'
import trace from '../../assets/svg/trace-aaad481c.svg'
import { Coordonnees, Echanges, ListeChrono, ListeDocuments, ListePaiements, NouvelleDemande, Stepper, telecharger } from './Blocs.jsx'
import { AVEC_DEVIS, ETATS, etatCanon, etatMemorise, MONTANT, PDF } from './donnees.js'

const ONGLETS = [['accueil', 'Accueil'], ['echanges', 'Échanges'], ['paiements', 'Paiements'], ['documents', 'Documents']]

export default function AccueilBureau({ etat: force }) {
  const nav = useNavigate()
  const etat = force ? etatCanon(force) : etatMemorise()
  const e = ETATS[etat]
  const [onglet, setOnglet] = useState('accueil')
  const [toutEch, setToutEch] = useState(false)

  const pageDevis = etat === 'devis' ? '/mon-espace/devis' : etat === 'refuse' ? '/mon-espace/devis/refuse' : '/mon-espace/devis/accepte'
  const lien = (cle) => {
    if (PDF[cle] && cle !== 'devis') return telecharger(PDF[cle])
    const vers = { devis: pageDevis, proto: '/mon-espace/prototype', docs: '/mon-espace/documents', acompte: '/mon-espace/etat/acompte/payer', solde: '/mon-espace/etat/solde/regler' }[cle]
    if (vers) nav(vers)
  }
  const doc = (cle) => (PDF[cle] ? telecharger(PDF[cle]) : nav('/mon-espace/prototype'))
  const cta = { devis: '/mon-espace/devis', acompte: '/mon-espace/etat/acompte/payer', maquettes: '/mon-espace/prototype', prototype: '/mon-espace/prototype', solde: '/mon-espace/etat/solde/regler', termine: '/mon-espace/documents', refuse: '/devis', nouveau: '/devis' }[etat]
  const demande = (k) => nav(k === 'audit' ? '/audit' : k === 'modifier' ? (etat === 'devis' || etat === 'acompte' ? '/mon-espace/devis/modifier' : '/devis') : '/devis')

  const projet = (
    <div className="acc-b__carte acc-b__carte--projet">
      <div className="acc-b__libelle">Votre projet {etat === 'nouveau' || etat === 'termine' || etat === 'refuse' ? null : <span className="acc-pastille acc-pastille--rose">À faire maintenant</span>}</div>
      <h2 className="acc-b__h2">{e.titre}</h2>
      {e.etape > 0 && <div className="acc-b__stepper"><Stepper etape={e.etape} libelles onClick={() => nav('/mon-espace/historique')} /></div>}
      {e.suite && <p className="acc-b__suite">{e.suite}</p>}
      <p className="acc-b__message">{e.message}</p>
      <div className="acc-b__actions">
        <button type="button" className="acc-bouton acc-bouton--rose" onClick={() => nav(cta)}>{e.cta}</button>
        {e.second && <button type="button" className="acc-bouton acc-bouton--contour" onClick={() => nav('/mon-espace/prototype')}>{e.second}</button>}
      </div>
    </div>
  )
  const chrono = (
    <div className="acc-b__carte acc-b__carte--chrono">
      <div className="acc-b__tete"><h3>Chronologie du projet</h3><button type="button" className="acc-lien" onClick={() => nav('/mon-espace/historique')}>Tout voir</button></div>
      <ListeChrono etat={etat} agir={lien} />
    </div>
  )
  const nouvelle = (
    <div className="acc-b__carte acc-b__carte--sombre">
      <h3 className="acc-b__sombre-t">Lancer une nouvelle demande</h3>
      <p className="acc-b__sombre-s">Sans repasser par le site : vos coordonnées sont déjà connues.</p>
      <NouvelleDemande agir={demande} sansModifier={etat === 'nouveau' || etat === 'refuse'} />
      <p style={{ margin: '18px 0 0' }}><button type="button" className="acc-lien" style={{ color: '#f3a6c0' }} onClick={() => nav('/mon-espace/demandes')}>Voir toutes mes demandes</button></p>
    </div>
  )
  const echanges = (
    <div className="acc-b__carte">
      <div className="acc-b__tete"><h3>Échanges avec l’équipe</h3>{!toutEch && <button type="button" className="acc-lien" onClick={() => { setToutEch(true); setOnglet('echanges') }}>Tout voir</button>}</div>
      <Echanges message={e.message} tout={toutEch || onglet === 'echanges'} onTout={() => { setToutEch(true); setOnglet('echanges') }} />
    </div>
  )
  const paiementsCarte = (
    <div className="acc-b__carte">
      <div className="acc-b__tete"><h3>Paiements</h3>{AVEC_DEVIS(etat) && <button type="button" className="acc-lien" onClick={() => nav(pageDevis)}>Détail</button>}</div>
      {AVEC_DEVIS(etat) && <p className="acc-b__montant">{MONTANT} <small>FCFA</small></p>}
      <ListePaiements etat={etat} agir={lien} />
      {etat === 'nouveau' && <button type="button" className="acc-bouton acc-bouton--rose" style={{ marginTop: 16 }} onClick={() => nav('/devis')}>Calculer mon prix</button>}
    </div>
  )
  const docsCarte = (
    <div className="acc-b__carte">
      <div className="acc-b__tete"><h3>Documents</h3><button type="button" className="acc-lien" onClick={() => nav('/mon-espace/documents')}>Tout voir</button></div>
      <ListeDocuments etat={etat} agir={doc} />
    </div>
  )
  const coord = (
    <div className="acc-b__carte">
      <div className="acc-b__tete"><h3>Mes coordonnées</h3></div>
      <Coordonnees />
    </div>
  )

  let panneau
  if (onglet === 'accueil') {
    panneau = (
      <>
        <div className="acc-b__col">{projet}{chrono}{nouvelle}</div>
        <div className="acc-b__col">{echanges}{paiementsCarte}{docsCarte}{coord}</div>
      </>
    )
  } else {
    const seul = { echanges, paiements: paiementsCarte, documents: docsCarte }[onglet]
    panneau = <div className="acc-b__col" style={{ gridColumn: '1 / -1' }}>{seul}</div>
  }

  return (
    <Bureau hauteur={1500}>
      <main className="acc-b">
        <h1 className="acc-b__titre">Mon espace.</h1>
        <img className="acc-b__trait" src={trace} alt="" aria-hidden="true" />
        <div className="acc-b__onglets" role="tablist">
          {ONGLETS.map(([k, t]) => (
            <button key={k} type="button" role="tab" aria-selected={onglet === k} className={`acc-b__onglet${onglet === k ? ' acc-b__onglet--actif' : ''}`} onClick={() => setOnglet(k)}>{t}</button>
          ))}
        </div>
        <div className="acc-b__panneau">{panneau}</div>
      </main>
    </Bureau>
  )
}
