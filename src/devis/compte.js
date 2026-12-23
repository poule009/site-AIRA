// Connexion du client par code e-mail (Supabase Auth) et lecture de SON dossier (table « dossiers »).
// La base ne laisse chaque personne lire que la ligne qui porte sa propre adresse.
import { ecrire, lire } from '../stockage.js'
import { BASE_URL, CLE_PUBLIQUE } from './envoi.js'

const entetes = (jeton) => ({ apikey: CLE_PUBLIQUE, 'Content-Type': 'application/json', ...(jeton ? { Authorization: `Bearer ${jeton}` } : {}) })
const poster = (chemin, corps) => fetch(`${BASE_URL}${chemin}`, { method: 'POST', headers: entetes(), body: JSON.stringify(corps) })

const garder = (s) => ecrire('compte', { jeton: s.access_token, relance: s.refresh_token, fin: Date.now() + (s.expires_in || 3600) * 1000, email: (s.user?.email || '').toLowerCase() })

// Renvoie '' si le code est parti, sinon le message à afficher.
export async function demanderCode(email) {
  try {
    const r = await poster('/auth/v1/otp', { email: email.trim().toLowerCase(), create_user: true })
    if (r.ok) return ''
    return r.status === 429 ? 'Un code vient déjà de partir. Patientez une minute avant d’en demander un autre.' : 'Le code n’a pas pu être envoyé. Réessayez dans un instant.'
  } catch (e) {
    return 'Pas de réseau. Vérifiez votre connexion puis réessayez.'
  }
}

export async function verifierCode(email, code) {
  try {
    const r = await poster('/auth/v1/verify', { type: 'email', email: email.trim().toLowerCase(), token: code })
    if (!r.ok) return false
    oublier()
    garder(await r.json())
    ecrire('session', true)
    await synchroniser()
    return true
  } catch (e) {
    return false
  }
}

function oublier() {
  for (const cle of ['compte', 'dossier', 'espace.etat', 'espace.profil', 'demandes']) ecrire(cle, null)
}
export function deconnecter() {
  oublier()
  ecrire('session', false)
}

export async function jetonValide() {
  const c = lire('compte', null)
  if (!c) return null
  if (Date.now() < c.fin - 60000) return c.jeton
  const r = await poster('/auth/v1/token?grant_type=refresh_token', { refresh_token: c.relance })
  if (!r.ok) { if (r.status === 400 || r.status === 401) deconnecter(); return null }
  garder(await r.json())
  return lire('compte', null).jeton
}

// Appelle une fonction Supabase au nom du client connecté ; renvoie null en cas d'échec.
export async function appelerServeur(fonction, corps) {
  try {
    const jeton = await jetonValide()
    if (!jeton) return null
    const r = await fetch(`${BASE_URL}/functions/v1/${fonction}`, { method: 'POST', headers: entetes(jeton), body: JSON.stringify(corps) })
    return r.ok ? await r.json() : null
  } catch (e) {
    return null
  }
}

// Nom de l'étape dans la base → nom de l'étape dans « Mon espace ».
const ETAPES = { envoyee: 'envoyee', devis: 'devis', acompte: 'acompte', maquettes: 'maquettes', valider: 'valider', prototype: 'prototype', solde: 'solde', termine: 'termine', refuse: 'refusee' }

export async function synchroniser() {
  try {
    const jeton = await jetonValide()
    if (!jeton) return
    const moi = encodeURIComponent(lire('compte', null)?.email || '')
    const r = await fetch(`${BASE_URL}/rest/v1/dossiers?email=eq.${moi}&select=*&order=maj.desc`, { headers: entetes(jeton), signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined })
    if (!r.ok) return
    const [ligne] = await r.json()
    const dossier = ligne && ETAPES[ligne.etat] ? ligne : null
    ecrire('dossier', dossier)
    if (dossier) ecrire('espace.etat', ETAPES[dossier.etat])
    const email = lire('compte', null)?.email || ''
    ecrire('espace.profil', { nom: dossier?.prenom || '', mail: email, wa: '', canal: 'E-mail' })
  } catch (e) {
    // hors ligne : on garde le dernier état connu
  }
}
