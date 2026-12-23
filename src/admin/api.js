// Lecture et écriture des dossiers pour l'administration. La base refuse tout à qui n'est pas
// dans la liste des administrateurs : rien ici ne protège les données, c'est le serveur qui le fait.
import { jetonValide } from '../devis/compte.js'
import { BASE_URL, CLE_PUBLIQUE } from '../devis/envoi.js'

async function appel(chemin, { method = 'GET', corps, prefer } = {}) {
  const jeton = await jetonValide()
  if (!jeton) throw new Error('session')
  const r = await fetch(BASE_URL + chemin, {
    method,
    headers: { apikey: CLE_PUBLIQUE, Authorization: `Bearer ${jeton}`, 'Content-Type': 'application/json', ...(prefer ? { Prefer: prefer } : {}) },
    body: corps === undefined ? undefined : JSON.stringify(corps),
  })
  if (!r.ok) throw new Error(`${r.status}`)
  const texte = await r.text()
  return texte ? JSON.parse(texte) : null
}

export const suisAdmin = () => appel('/rest/v1/rpc/est_admin', { method: 'POST', corps: {} })

export async function toutLire() {
  const [dossiers, demandes, echanges, reglages, notes, etudes] = await Promise.all([
    appel('/rest/v1/dossiers?select=*&order=cree.desc'),
    appel('/rest/v1/demandes?select=id,recue,donnees&type=in.(devis,audit)&order=recue.desc&limit=500'),
    appel('/rest/v1/echanges?select=*&order=id.desc&limit=2000'),
    appel('/rest/v1/reglages?select=tarifs&id=eq.1'),
    appel('/rest/v1/notes?select=*'),
    appel('/rest/v1/etudes?select=*&order=cree.desc'),
  ])
  return { dossiers, demandes, echanges, tarifs: reglages[0]?.tarifs, notes, etudes }
}

// N'écrit que si le dossier est toujours à l'étape affichée : le client a pu agir entre-temps.
export async function changer(d, patch) {
  const lignes = await appel(`/rest/v1/dossiers?id=eq.${d.id}&statut=eq.${d.statut}`, { method: 'PATCH', corps: patch, prefer: 'return=representation' })
  if (!lignes.length) throw new Error('change')
  return lignes[0]
}
export const ecrireEchange = (d, texte, genre = 'message') =>
  appel('/rest/v1/echanges', { method: 'POST', corps: { dossier_id: d.id, auteur: 'aira', genre, texte: texte.slice(0, 3000) }, prefer: 'return=minimal' })
export const ecrireTarifs = (tarifs) => appel('/rest/v1/reglages?id=eq.1', { method: 'PATCH', corps: { tarifs }, prefer: 'return=minimal' })
export const ecrireNote = (email, note) => appel('/rest/v1/notes?on_conflict=email', { method: 'POST', corps: { email, note }, prefer: 'resolution=merge-duplicates,return=minimal' })
export const ajouterEtude = (e) => appel('/rest/v1/etudes', { method: 'POST', corps: e, prefer: 'return=minimal' })
export const basculerEtude = (e) => appel(`/rest/v1/etudes?id=eq.${e.id}`, { method: 'PATCH', corps: { visible: !e.visible }, prefer: 'return=minimal' })

// Les fichiers et les vocaux sont privés : on les récupère avec la session de l'administrateur.
export async function ouvrirPiece(chemin) {
  const jeton = await jetonValide()
  const r = await fetch(`${BASE_URL}/storage/v1/object/authenticated/pieces/${chemin.split('/').map(encodeURIComponent).join('/')}`, { headers: { apikey: CLE_PUBLIQUE, Authorization: `Bearer ${jeton}` } })
  if (!r.ok) throw new Error(`${r.status}`)
  return URL.createObjectURL(await r.blob())
}
