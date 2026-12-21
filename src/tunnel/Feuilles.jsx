import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { envoyerDemande } from '../devis/envoi.js'
import { contactValide, resumeTexte, useTunnel } from './TunnelContext.jsx'
import { COMPLEXITES, estimer } from './estimation.js'

// Fenêtre « Vos coordonnées » puis « Demande envoyée » : feuille du bas sur mobile, fenêtre centrée sur ordinateur.
export function FeuilleEnvoi({ onFermer }) {
  const { etat, majContact, remettre } = useTunnel()
  const navigate = useNavigate()
  const [envoyee, setEnvoyee] = useState(false)
  const c = etat.contact
  const pret = contactValide(c)
  const whatsapp = c.canal === 'whatsapp'
  const valeur = whatsapp ? c.numero : c.email

  const valider = () => {
    if (!pret) return
    const r = estimer(etat, 4)
    envoyerDemande('devis', {
      genre: 'tunnel',
      resume: resumeTexte(etat),
      fourchette: r.texte,
      prestation: r.prestation.nom,
      volume: r.volume.libelle,
      complexite: r.complexite.nom,
      budget: r.budget.libelle,
      delai: r.delai.libelle,
      besoin: etat.besoin,
      lien: etat.lien,
      fichier: etat.fichier,
      contact: c,
    })
    setEnvoyee(true)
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

  return (
    <div className="tn-feuille" role="dialog" aria-modal="true" aria-label={envoyee ? 'Demande envoyée' : 'Vos coordonnées'}>
      <button className="tn-voile" type="button" aria-label="Fermer" tabIndex={-1} onClick={fermer} />
      <div className={'tn-panneau' + (envoyee ? ' tn-panneau--ok' : '')}>
        <button type="button" className="tn-fermer" aria-label="Fermer" onClick={fermer}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {!envoyee ? (
          <>
            <h2 className="tn-feuille__titre">Vos coordonnées</h2>
            <p className="tn-feuille__sous">Pour vous envoyer votre devis et ouvrir votre espace de suivi.</p>
            <label className="tn-champ">
              <span className="tn-champ__libelle">Prénom</span>
              <input className="tn-champ__saisie" name="prenom" autoComplete="given-name" value={c.prenom} onChange={(e) => majContact('prenom', e.target.value)} />
            </label>
            <div className="tn-champ">
              <span className="tn-champ__libelle">Répondez-moi par</span>
              <div className="tn-segments" role="group" aria-label="Canal de réponse">
                {[['whatsapp', 'WhatsApp'], ['email', 'E-mail']].map(([v, l]) => (
                  <button key={v} type="button" aria-pressed={c.canal === v} className={'tn-segments__bouton' + (c.canal === v ? ' est-actif' : '')} onClick={() => majContact('canal', v)}>{l}</button>
                ))}
              </div>
            </div>
            <label className="tn-champ">
              <span className="tn-champ__libelle">{whatsapp ? 'Numéro WhatsApp' : 'Adresse e-mail'}</span>
              <input
                className="tn-champ__saisie"
                name="joindre"
                type={whatsapp ? 'tel' : 'email'}
                inputMode={whatsapp ? 'tel' : 'email'}
                autoComplete={whatsapp ? 'tel' : 'email'}
                placeholder={whatsapp ? '77 123 45 67' : 'awa@agence-exemple.sn'}
                value={valeur}
                onChange={(e) => majContact(whatsapp ? 'numero' : 'email', e.target.value)}
              />
            </label>
            <button type="button" className="tn-bouton" disabled={!pret} onClick={valider}>Envoyer ma demande</button>
            <button type="button" className="tn-lien tn-lien--centre" onClick={onFermer}>Revenir au récapitulatif</button>
          </>
        ) : (
          <>
            <span className="tn-confettis" aria-hidden="true"><i style={{ "--dx": "-120px", "--dy": "-70px", "--r": "200deg", "--c": "#d81e5b" }} /><i style={{ "--dx": "-90px", "--dy": "-120px", "--r": "-160deg", "--c": "#1c1220" }} /><i style={{ "--dx": "-50px", "--dy": "-150px", "--r": "120deg", "--c": "#f3a6c0" }} /><i style={{ "--dx": "0px", "--dy": "-165px", "--r": "-90deg", "--c": "#17613c" }} /><i style={{ "--dx": "55px", "--dy": "-150px", "--r": "200deg", "--c": "#d81e5b" }} /><i style={{ "--dx": "95px", "--dy": "-115px", "--r": "-140deg", "--c": "#f3a6c0" }} /><i style={{ "--dx": "125px", "--dy": "-65px", "--r": "160deg", "--c": "#1c1220" }} /><i style={{ "--dx": "-135px", "--dy": "-20px", "--r": "-120deg", "--c": "#f3a6c0" }} /><i style={{ "--dx": "135px", "--dy": "-15px", "--r": "90deg", "--c": "#17613c" }} /><i style={{ "--dx": "-70px", "--dy": "-95px", "--r": "240deg", "--c": "#17613c" }} /><i style={{ "--dx": "75px", "--dy": "-100px", "--r": "-200deg", "--c": "#d81e5b" }} /><i style={{ "--dx": "20px", "--dy": "-130px", "--r": "150deg", "--c": "#1c1220" }} /></span>
            <span className="tn-coche" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="#17613c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <h2 className="tn-feuille__titre">Demande envoyée.</h2>
            <p className="tn-feuille__sous">Un devis définitif vous sera transmis après étude de votre demande.</p>
            <div className="tn-recu">
              <span className="tn-recu__libelle">{whatsapp ? 'Votre numéro WhatsApp' : 'Votre adresse e-mail'}</span>
              <span className="tn-recu__valeur">{valeur}</span>
              <button type="button" className="tn-lien" onClick={() => setEnvoyee(false)}>{whatsapp ? 'Modifier le numéro' : 'Modifier l’adresse'}</button>
            </div>
            <button type="button" className="tn-bouton" onClick={suivre}>Suivre ma demande</button>
            <button type="button" className="tn-lien tn-lien--centre" onClick={fermer}>Retour à l’accueil</button>
            <button type="button" className="tn-lien tn-lien--centre" onClick={() => navigate('/aide')}>Besoin d’aide ?</button>
          </>
        )}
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
          <li><strong>Ce que vous n’avez pas encore</strong> (logo, charte graphique, design system) s’ajoute, car l’agence le conçoit.</li>
          <li><strong>Un délai urgent</strong> peut entraîner un supplément.</li>
        </ol>
        <p className="tn-feuille__sous">Dans votre cas : base de travail {new Intl.NumberFormat('fr-FR').format(r.base).replace(/\s/g, '\u00A0')} FCFA, soit une fourchette de {r.texte} FCFA. Un devis définitif vous sera transmis après étude de votre demande.</p>
        <button type="button" className="tn-bouton" onClick={onFermer}>Compris</button>
      </div>
    </div>
  )
}
