// Fichiers choisis par le client : gardés en mémoire jusqu'à l'envoi (trop lourds pour le stockage du navigateur).
export const TAILLE_MAX = 10 * 1024 * 1024
export const TROP_LOURD = 'Fichier trop lourd : 10 Mo au maximum.'
const choisis = new Map()
export const garder = (emplacement, fichier) => choisis.set(emplacement, fichier)
// Rend le fichier seulement s'il porte encore le nom affiché (il est perdu si la page est rechargée).
export const retrouver = (emplacement, nom) => {
  const f = choisis.get(emplacement)
  return f && f.name === nom ? f : null
}
