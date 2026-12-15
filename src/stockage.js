// Mémoire locale du navigateur : sans serveur, c'est ici que l'application se souvient de l'avancement.
export function lire(cle, defaut = null) {
  try {
    const v = window.localStorage.getItem('aira.' + cle)
    return v === null ? defaut : JSON.parse(v)
  } catch (e) {
    return defaut
  }
}

export function ecrire(cle, valeur) {
  try {
    window.localStorage.setItem('aira.' + cle, JSON.stringify(valeur))
  } catch (e) {
    /* stockage indisponible : on continue sans mémoire */
  }
}

// Vérifie un champ saisi (nom, type) : 'phone' (9 chiffres au moins), 'email', ou 'text' (non vide).
export function valide(nom, type = 'text') {
  const v = String(lire('champ.' + nom, '') || '').trim()
  if (type === 'phone') return v.replace(/\D/g, '').length >= 9
  if (type === 'email') return /^\S+@\S+\.\S+$/.test(v)
  return v.length > 0
}
