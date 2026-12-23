import { useEffect, useRef, useState } from 'react'
import { ecrire } from '../stockage.js'
import { useNavigate } from 'react-router-dom'
import { useAudit } from './AuditContext.jsx'
import Bouton from '../devis/Bouton.jsx'
import BarreTunnel from '../tunnel/BarreTunnel.jsx'
import CarteTache from './CarteTache.jsx'
import ChampAudit from './ChampAudit.jsx'
import Captures from './Captures.jsx'
import DetailFacultatif from './DetailFacultatif.jsx'
import svg8767f7c4 from '../assets/svg/trait-en-vague-8767f7c4.svg'
import './ProduitAudit.css'
import FiltreLiquide from '../travaux/FiltreLiquide.jsx'
import { retourSur } from '../retour.js'

export default function ProduitAudit() {
  const navigate = useNavigate()
  const d = useAudit()
  const fichier = useRef(null)
  const [erreur, setErreur] = useState(false)
  useEffect(() => { ecrire('audit.appareil-choisi', d.appareil) }, [d.appareil])
  const retour = () => retourSur(navigate)
  const continuer = () => { if (!d.tache) { setErreur(true); return } navigate('/audit/contact') }
  return (
    <main className="produitaudit__racine">
      <input ref={fichier} type="file" accept="image/*" multiple hidden onChange={(e) => { d.ajouterCaptures(e.target.files); e.target.value = '' }} />
      <BarreTunnel etape={1} total={2} onRetour={retour} onAide={() => navigate('/aide')} />
      <div className="produitaudit__section-1">
        <div className="produitaudit__espace-1" aria-hidden="true" />
        <h2 className="produitaudit__votre-produit-1">{"Votre"}<br />{"produit."}</h2>
        <img className="produitaudit__trait-en-vague-1" src={svg8767f7c4} alt="" aria-hidden="true" />
        <div className="produitaudit__espace-2" aria-hidden="true" />
      </div>
      <div className="produitaudit__formulaire-produit-1">
        <div className="produitaudit__champ-lien-1">
          <p className="produitaudit__libelle-1">{"Lien de votre site ou application"}</p>
          <div className="produitaudit__zone-1">
            <input className="produitaudit__valeur-1" aria-label="Lien de votre site ou application" name="lien" type="url" inputMode="url" autoComplete="url" value={d.lien} placeholder="Touchez pour coller le lien" onChange={(e) => d.maj("lien", e.target.value)} />
          </div>
        </div>
        <div className="produitaudit__espace-3" aria-hidden="true" />
        <p className="produitaudit__ou-1">{"ou"}</p>
        <div className="produitaudit__espace-4" aria-hidden="true" />
        <Captures className="produitaudit__captures-1" nombre={d.captures.length} onClick={d.captures.length ? d.retirerCaptures : () => fichier.current?.click()} />
        <div className="produitaudit__espace-5" aria-hidden="true" />
        <p className="produitaudit__quelle-tache-voulez-vous-qu--1">{"Quelle tâche voulez-vous qu’on vérifie ?"}</p>
        <div className="produitaudit__espace-6" aria-hidden="true" />
        <p className="produitaudit__choisissez-en-une-seule-1">{"Une tâche par audit."}</p>
        <div className="produitaudit__espace-7" aria-hidden="true" />
        <>
      <div className="produitaudit__taches-2">
        <div className="produitaudit__rangee-1">
          <CarteTache className="produitaudit__tache-s-inscrire-1" titre="S’inscrire" detail="Créer un compte" selectionne={d.tache === "inscrire"} onClick={() => d.maj("tache", "inscrire")} />
          <CarteTache className="produitaudit__tache-payer-1" titre="Payer" detail="Régler un achat" selectionne={d.tache === "payer"} onClick={() => d.maj("tache", "payer")} />
        </div>
        <div className="produitaudit__rangee-2">
          <CarteTache className="produitaudit__tache-commander-1" titre="Commander" detail="Choisir puis valider" selectionne={d.tache === "commander"} onClick={() => d.maj("tache", "commander")} />
          <CarteTache className="produitaudit__tache-autre-1" titre="Autre" detail="Vous précisez" selectionne={d.tache === "autre"} onClick={() => d.maj("tache", "autre")} />
        </div>
      </div>
        {d.tache === "autre" && (
          <>
      <div className="produitaudit__espace-8" aria-hidden="true" />
      <ChampAudit className="produitaudit__champ-autre-1" id="autre" libelle="Quelle tâche ?" valeur={d.autre} onChange={(v) => d.maj("autre", v)} placeholder="Touchez pour écrire" />
          </>
        )}
      </>
        <p className="produitaudit__choisissez-en-une-seule-1" style={{ marginTop: 14 }}>{"Une autre tâche ? Notez-la en détail, elle sera chiffrée à part."}</p>
        <div className="produitaudit__espace-9" aria-hidden="true" />
        <p className="produitaudit__sur-quel-appareil-1">{"Sur quel appareil ?"}</p>
        <div className="produitaudit__espace-10" aria-hidden="true" />
        <FiltreLiquide variante="clair" nom="Appareil" options={[["telephone","Téléphone"],["ordinateur","Ordinateur"],["deux","Les deux"]]} choix={d.appareil} onChoix={(c) => d.maj("appareil", d.appareil === c ? "" : c)} />
        {d.appareil === "deux" && <p className="produitaudit__choisissez-en-une-seule-1" style={{ marginTop: 14 }}>{"Un audit par appareil : 2 audits, 400 000 FCFA, 8 jours ouvrés."}</p>}
        <div className="produitaudit__espace-11" aria-hidden="true" />
        <DetailFacultatif className="produitaudit__detail-facultatif-1" titre="Ajouter un détail (facultatif)" valeur={d.detail} onChange={(v) => d.maj("detail", v)} placeholder="Exemple : « Les gens abandonnent au moment de commander. »" />
        <div className="produitaudit__espace-12" aria-hidden="true" />
        <p className="produitaudit__ne-saisissez-aucun-mot-de-pa-1">{"Ne saisissez aucun mot de passe. Si un accès est nécessaire, nous vous demanderons un compte de démonstration."}</p>
        <div className="produitaudit__espace-13" aria-hidden="true" />
        <>
        {erreur && !d.tache && (
          <>
      <p className="produitaudit__msg-erreur-1">{"Choisissez la tâche à vérifier."}</p>
      <div className="produitaudit__espace-14" aria-hidden="true" />
          </>
        )}
        <Bouton className="produitaudit__bouton-continuer-1" onClick={continuer}>Continuer</Bouton>
      </>
        <div className="produitaudit__espace-15" aria-hidden="true" />
      </div>
      <div className="produitaudit__barre-fixe-1">
        <p className="produitaudit__rappel-de-prix-1">{d.appareil === "deux" ? "400 000 FCFA · 2 audits en 8 jours ouvrés" : "200 000 FCFA · rapport en 5 jours ouvrés"}</p>
        <Bouton className="produitaudit__bouton-continuer-2" onClick={continuer}>Continuer</Bouton>
      </div>
    </main>
  )
}
