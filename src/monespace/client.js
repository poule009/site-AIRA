// Les données de Mon espace : les dossiers de la personne connectée, et ce qu'elle a le droit d'y faire.
import { jetonValide } from '../devis/compte.js'
import { BASE_URL, CLE_PUBLIQUE } from '../devis/envoi.js'
import { lire } from '../stockage.js'

async function appel(chemin, corps) {
  const jeton = await jetonValide()
  if (!jeton) throw new Error('session')
  const r = await fetch(BASE_URL + chemin, {
    method: corps ? 'POST' : 'GET',
    headers: { apikey: CLE_PUBLIQUE, Authorization: `Bearer ${jeton}`, 'Content-Type': 'application/json' },
    body: corps ? JSON.stringify(corps) : undefined,
  })
  if (!r.ok) throw new Error(`${r.status}`)
  return r.json()
}

export async function lireMonEspace() {
  // toujours filtré par adresse : un administrateur ne doit voir ici que ses propres demandes
  const moi = encodeURIComponent(lire('compte', null)?.email || '')
  const dossiers = await appel(`/rest/v1/dossiers?email=eq.${moi}&select=*&order=cree.desc`)
  const echanges = dossiers.length ? await appel(`/rest/v1/echanges?dossier_id=in.(${dossiers.map((d) => d.id).join(',')})&select=*&order=id.asc`) : []
  return { dossiers, echanges }
}

export const agirSurDossier = (dossier, action, texte = '', ecran = '') => appel('/rest/v1/rpc/action_client', { p_dossier: dossier, p_action: action, p_texte: texte, p_ecran: ecran })
