// Paiement de l'acompte et du solde (FedaPay, mode test) : tout se décide côté serveur,
// dans la fonction « paiement » de Supabase. Le site ne fait qu'ouvrir la page de paiement.
import { ecrire, lire } from '../stockage.js'
import { appelerServeur, synchroniser } from './compte.js'

export const ANNONCE = 'Mode test : aucun argent n’est débité. Ouverture de la page de paiement…'
const ECHEC = 'La page de paiement ne s’ouvre pas. Réessayez dans un instant.'

export async function payer(prevenir, dossier) {
  prevenir(ANNONCE)
  const r = await appelerServeur('paiement', { action: 'creer', dossier })
  if (r?.url) window.location.assign(r.url)
  else prevenir(ECHEC)
}

// Au retour de la page de paiement : on demande au serveur si l'argent (de test) est bien passé.
export async function retourDePaiement() {
  const q = new URLSearchParams(window.location.search)
  const id = q.get('id')
  if (!id) return
  window.history.replaceState(window.history.state, '', window.location.pathname)
  const r = await appelerServeur('paiement', { action: 'verifier', id })
  await synchroniser()
  const message = !r?.statut ? 'Nous n’avons pas pu vérifier le paiement. Rechargez la page dans un instant.'
    : r.statut === 'approved' ? 'Paiement de test confirmé, merci.'
    : r.statut === 'pending' ? 'Paiement en attente de confirmation.'
    : 'Le paiement n’a pas abouti. Vous pouvez réessayer.'
  ecrire('paiement.message', message)
}

export function messageDePaiement() {
  const m = lire('paiement.message', '')
  if (m) ecrire('paiement.message', null)
  return m
}
