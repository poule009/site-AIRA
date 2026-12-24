// Point unique d'envoi des demandes (devis, audit, messages) vers la base Supabase, table « demandes ».
// L'adresse et la clé « publishable » peuvent être visibles : la table n'accepte que des dépôts,
// personne ne peut relire les demandes depuis le site. Ne jamais mettre ici la clé « secret ».
import { ecrire, lire } from '../stockage.js'

export const BASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://rdpxyzbnfyopnoezhryr.supabase.co'
export const CLE_PUBLIQUE = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_QnkGFVJ1kOABceQs-HG6hw_C2B0Sly-'

async function deposer({ type, donnees }) {
  try {
    const reponse = await fetch(`${BASE_URL}/rest/v1/demandes`, {
      method: 'POST',
      headers: { apikey: CLE_PUBLIQUE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ type, donnees }),
      keepalive: true,
      signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
    })
    return reponse.ok
  } catch (e) {
    return false
  }
}

// Demandes gardées par une ancienne version du site quand le réseau manquait : elles repartent ici.
let enCours = false
export async function renvoyerEnAttente() {
  if (enCours) return
  enCours = true
  const attente = lire('aRenvoyer', [])
  const parties = []
  for (const demande of attente) if (await deposer(demande)) parties.push(demande.cle)
  if (parties.length) ecrire('aRenvoyer', lire('aRenvoyer', []).filter((d) => !parties.includes(d.cle)))
  enCours = false
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', renvoyerEnAttente)
  setTimeout(renvoyerEnAttente, 2000)
}

// Les fichiers et les vocaux vont dans l'espace privé « pieces » : on peut y déposer, pas relire.
const extension = (mime) => (/mp4|m4a|aac/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : 'webm')
function preparer(pieces) {
  const dossier = `${new Date().toISOString().slice(0, 10)}-${Math.random().toString(36).slice(2, 10)}`
  return pieces.filter((p) => p && p.blob).map((p, i) => {
    const nom = p.nom || p.blob.name || `vocal-${i + 1}.${extension(p.blob.type)}`
    const sur = nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9._-]+/g, '-').slice(-80)
    return { genre: p.genre, nom, chemin: `${dossier}/${i + 1}-${sur}`, blob: p.blob }
  })
}

let piecesEnAttente = []
async function deposerPiece(piece) {
  try {
    const reponse = await fetch(`${BASE_URL}/storage/v1/object/pieces/${piece.chemin}`, {
      method: 'POST',
      headers: { apikey: CLE_PUBLIQUE, 'Content-Type': piece.blob.type || 'application/octet-stream' },
      body: piece.blob,
    })
    return reponse.ok
  } catch (e) {
    return false
  }
}
async function deposerPieces(liste) {
  for (const piece of liste) if (!(await deposerPiece(piece))) piecesEnAttente.push(piece)
}
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    const liste = piecesEnAttente
    piecesEnAttente = []
    deposerPieces(liste)
  })
}

// Rien n'est noté comme envoyé tant que la base n'a pas répondu : en cas d'échec,
// c'est devis/envoyer.js qui le dit au client et lui propose de réessayer.
export async function envoyerDemande(type, donnees, pieces = []) {
  const jointes = preparer(pieces)
  if (jointes.length) donnees = { ...donnees, pieces: jointes.map(({ blob, ...p }) => p) }
  if (!(await deposer({ type, donnees }))) return { ok: false, raison: 'reseau' }
  // Journal local : chaque demande est aussi gardée dans le navigateur (Mon espace le lit).
  ecrire('demandes', [...lire('demandes', []), { type, recue: new Date().toISOString(), ...donnees }])
  // une nouvelle demande repart de « En cours d’étude » dans Mon espace
  if (type === 'devis' || type === 'audit') ecrire('espace.etat', 'envoyee')
  // La demande est partie ; les fichiers, plus lourds, suivent sans faire attendre.
  deposerPieces(jointes)
  return { ok: true }
}
