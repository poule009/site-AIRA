// Point unique d'envoi des demandes (devis et audit) vers le formulaire hébergé (Google Apps Script).
// L'adresse du formulaire se règle dans le fichier .env : VITE_FORM_URL=https://script.google.com/macros/s/.../exec
// Tant qu'elle n'est pas renseignée, rien n'est envoyé (le parcours fonctionne quand même).
const URL_FORMULAIRE = import.meta.env.VITE_FORM_URL

import { ecrire, lire } from '../stockage.js'

export async function envoyerDemande(type, donnees) {
  // Journal local : chaque demande est gardée dans le navigateur, même sans formulaire hébergé.
  ecrire('demandes', [...lire('demandes', []), { type, recue: new Date().toISOString(), ...donnees }])
  // une nouvelle demande repart de « En cours d’étude » dans Mon espace
  if (type === 'devis' || type === 'audit') ecrire('espace.etat', 'envoyee')
  if (!URL_FORMULAIRE) {
    if (import.meta.env.DEV) console.info('[AIRA] VITE_FORM_URL absent : demande non envoyée', type, donnees)
    return { ok: false, raison: 'non-configure' }
  }
  try {
    await fetch(URL_FORMULAIRE, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type, recue: new Date().toISOString(), ...donnees }),
    })
    return { ok: true }
  } catch (e) {
    return { ok: false, raison: 'reseau' }
  }
}
