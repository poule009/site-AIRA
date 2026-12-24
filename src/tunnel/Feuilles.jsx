import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Confirmation } from '../audit/AuditEnvoyee.jsx'
import Icone from '../components/Icone.jsx'
import { useBureau } from '../bureau/useBureau.jsx'
import { envoyer } from '../devis/envoyer.js'
import { retrouver } from '../devis/pieces.js'
import { contactValide, resumeTexte, useTunnel, aCreer, avecTests } from './TunnelContext.jsx'
import { COMPLEXITES, estimer } from './estimation.js'

// Fenêtre « Vos coordonnées » puis « Demande envoyée » : feuille du bas sur mobile, fenêtre centrée sur ordinateur.
export function FeuilleEnvoi({ onFermer }) {
  const { etat, majContact, remettre, vocaux } = useTunnel()
  const navigate = useNavigate()
  const [envoyee, setEnvoyee] = useState(false)
  const bureau = useBureau()
  const c = { ...etat.contact, canal: 'email' }
  const pret = contactValide(c)
  const valeur = c.email.trim()

  const valider = async () => {
    if (!pret) return
    const r = estimer(etat, 4)
    const parti = await envoyer('devis', {
      genre: 'tunnel',
      resume: resumeTexte(etat),
      fourchette: r.texte,
      prestation: r.prestation.nom,
      volume: r.volume.libelle,
      complexite: r.complexite.nom,
      delai: r.delai.libelle,
      besoin: etat.besoin,
      lien: etat.lien,
      fichier: etat.fichier,
      existant: aCreer(etat),
      tests: avecTests(etat),
      contact: c,
    }, [
      ...vocaux.map((v) => ({ genre: 'vocal', blob: v.blob })),
      { genre: 'fichier', blob: retrouver('tunnel', etat.fichier) },
    ], `Bonjour, je voudrais un devis : ${resumeTexte(etat)} (${r.texte} FCFA).`)
    if (parti) setEnvoyee(true)
  }
  const suivre = () => {
    const canal = c.canal
    const v = valeur
    remettre()
    navigate('/connexion', { state: { canal, valeur: v } })
  }

  // Une fois la demande partie, fermer la fenêtre ramène à l'accueil (le tunnel repart de zéro).
  const fermer = () => {
    if (envoyee) { remettre(); navigate('/') } else onFermer()
  }
  useEffect(() => {
    const touche = (e) => { if (e.key === 'Escape') fermer() }
    window.addEventListener('keydown', touche)
    return () => window.removeEventListener('keydown', touche)
  })

  if (envoyee) {
    return (
      <div className="confirmation-plein" role="dialog" aria-modal="true" aria-label="Demande envoyée">
        <Confirmation
          bureau={bureau}
          prenom={c.prenom.trim()}
          etapes={[
            ['Nous préparons votre devis', `Après étude, vous le recevrez par e-mail à ${valeur}`],
            ['Vous décidez', 'Rien ne démarre sans votre accord'],
          ]}
          onSuivre={suivre}
          liens={[
            ['Modifier l’adresse', () => setEnvoyee(false)],
            ['Retour à l’accueil', fermer],
            ['Besoin d’aide ?', () => navigate('/aide')],
          ]}
        >
          <div className="confirmation-plein__haut">
            <Link to="/" onClick={remettre} aria-label="AIRA, accueil"><Icone /></Link>
            <button type="button" className="confirmation-plein__fermer" aria-label="Fermer" onClick={fermer}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </Confirmation>
      </div>
    )
  }

  return (
    <div className="tn-feuille" role="dialog" aria-modal="true" aria-label="Vos coordonnées">
      <button className="tn-voile" type="button" aria-label="Fermer" tabIndex={-1} onClick={fermer} />
      <div className="tn-panneau">
        <button type="button" className="tn-fermer" aria-label="Fermer" onClick={fermer}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <h2 className="tn-feuille__titre">Vos coordonnées</h2>
        <p className="tn-feuille__sous">Pour vous envoyer votre devis et ouvrir votre espace de suivi.</p>
        <label className="tn-champ">
          <span className="tn-champ__libelle">Prénom</span>
          <input className="tn-champ__saisie" name="prenom" autoComplete="given-name" value={c.prenom} onChange={(e) => majContact('prenom', e.target.value)} />
        </label>
        <label className="tn-champ">
          <span className="tn-champ__libelle">Adresse e-mail</span>
          <input className="tn-champ__saisie" name="joindre" type="email" inputMode="email" autoComplete="email" placeholder="awa@agence-exemple.sn" value={c.email} onChange={(e) => majContact('email', e.target.value)} />
        </label>
        <label className="tn-champ">
          <span className="tn-champ__libelle">Numéro WhatsApp (facultatif)</span>
          <input className="tn-champ__saisie" name="numero" type="tel" inputMode="tel" autoComplete="tel" placeholder="77 123 45 67" value={c.numero} onChange={(e) => majContact('numero', e.target.value)} />
        </label>
        <button type="button" className="tn-bouton" disabled={!pret} onClick={valider}>Envoyer ma demande</button>
        <button type="button" className="tn-lien tn-lien--centre" onClick={onFermer}>Revenir au récapitulatif</button>
      </div>
    </div>
  )
}

// Fenêtre « Comment l'estimation est calculée ».
export function FeuilleCalcul({ onFermer }) {
  const { etat } = useTunnel()
  const r = estimer(etat, 4)
  return (
    <div className="tn-feuille" role="dialog" aria-modal="true" aria-label="Comment l’estimation est calculée">
      <button className="tn-voile" type="button" aria-label="Fermer" tabIndex={-1} onClick={onFermer} />
      <div className="tn-panneau">
        <h2 className="tn-feuille__titre">Comment l’estimation est calculée</h2>
        <ol className="tn-calcul">
          <li><strong>Une base de travail.</strong> Le nombre d’écrans multiplié par le prix d’un écran selon la complexité ({COMPLEXITES.map((c) => `${c.nom.toLowerCase()} : ${new Intl.NumberFormat('fr-FR').format(c.prix).replace(/\s/g, '\u00A0')}`).join(', ')}).</li>
          <li><strong>Une marge de ± 15 %</strong> sur cette base, parce que le nombre d’écrans exact se précise à l’étude.</li>
          <li><strong>Ce que vous nous demandez de créer</strong> (logo, charte graphique, design system) s’ajoute. Sinon, aucun supplément.</li>
          <li><strong>Les tests avec 5 utilisateurs</strong>, si vous les cochez, ajoutent 160{'\u00a0'}000 FCFA, hors dédommagement des participants et corrections après les tests.</li>
          <li><strong>Un délai urgent</strong> ajoute 20 %.</li>
        </ol>
        <p className="tn-feuille__sous">Dans votre cas : base de travail {new Intl.NumberFormat('fr-FR').format(r.base).replace(/\s/g, '\u00A0')} FCFA, soit une fourchette de {r.texte} FCFA. Un devis définitif vous sera transmis après étude de votre demande.</p>
        <button type="button" className="tn-bouton" onClick={onFermer}>Compris</button>
      </div>
    </div>
  )
}
