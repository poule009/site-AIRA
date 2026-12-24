// Envoi d'une demande avec retour visible : « Envoi en cours » si c'est long,
// puis, en cas d'échec, « Réessayer » ou « Écrire sur WhatsApp ».
import { envoyerDemande } from './envoi.js'
import { urlWhatsApp } from './whatsapp.js'
import './envoyer.css'

const MESSAGE = 'Bonjour, je n’arrive pas à envoyer ma demande sur le site AIRA.'
let enCours = false

// Répond true (parti), false (le client a fermé après un échec) ou null (déjà en cours, ou page quittée).
export function envoyer(type, donnees, pieces = [], message = MESSAGE) {
  if (enCours) return Promise.resolve(null)
  enCours = true
  return new Promise((repondre) => {
    const boite = document.createElement('dialog')
    boite.className = 'envoi'
    boite.setAttribute('aria-labelledby', 'envoi-titre')
    boite.innerHTML = `
      <h2 class="envoi__titre" id="envoi-titre"></h2>
      <p class="envoi__texte" role="status"></p>
      <div class="envoi__actions">
        <button type="button" class="envoi__bouton">Réessayer</button>
        <a class="envoi__second" target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
        <button type="button" class="envoi__fermer">Fermer</button>
      </div>`
    const titre = boite.querySelector('.envoi__titre')
    const texte = boite.querySelector('.envoi__texte')
    const actions = boite.querySelector('.envoi__actions')
    boite.querySelector('.envoi__second').href = urlWhatsApp(message)
    let attente = true
    let fini = false
    let minuteur

    const ouvrir = () => { if (!boite.isConnected) document.body.appendChild(boite); if (!boite.open) boite.showModal() }
    const finir = (resultat) => {
      if (fini) return
      fini = true
      enCours = false
      clearTimeout(minuteur)
      window.removeEventListener('popstate', quitter)
      if (boite.open) boite.close()
      boite.remove()
      repondre(resultat)
    }
    const quitter = () => finir(null)
    const montrerAttente = () => {
      titre.textContent = 'Envoi en cours…'
      texte.textContent = 'Un instant.'
      actions.hidden = true
      ouvrir()
    }
    const montrerEchec = () => {
      titre.textContent = 'Votre demande n’est pas partie.'
      texte.textContent = 'Vérifiez votre connexion internet, puis réessayez. Vos réponses sont conservées sur cette page.'
      actions.hidden = false
      ouvrir()
      boite.querySelector('.envoi__bouton').focus()
    }
    const essayer = async () => {
      attente = true
      if (boite.open) montrerAttente()
      else minuteur = setTimeout(montrerAttente, 400)
      const r = await envoyerDemande(type, donnees, pieces).catch(() => ({ ok: false }))
      clearTimeout(minuteur)
      attente = false
      if (fini) return
      if (r.ok) finir(true)
      else montrerEchec()
    }

    boite.querySelector('.envoi__bouton').addEventListener('click', essayer)
    boite.querySelector('.envoi__fermer').addEventListener('click', () => finir(false))
    // Échap ferme seulement cette boîte, et jamais pendant l'envoi.
    boite.addEventListener('keydown', (e) => e.stopPropagation())
    boite.addEventListener('cancel', (e) => { e.preventDefault(); if (!attente) finir(false) })
    window.addEventListener('popstate', quitter)
    essayer()
  })
}
