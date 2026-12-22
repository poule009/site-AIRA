// Pour ajouter une identité visuelle plus tard : un projet avec type 'identites'.
// Le filtre « Identités » apparaîtra alors tout seul.
export const TYPES = { jang: 'applications', ker: 'applications', wer: 'sites', yoon: 'applications', ndawal: 'sites', natt: 'applications' }
const NOMS = [['sites', 'Sites'], ['applications', 'Applications'], ['identites', 'Identités']]

export function optionsFiltre(types = Object.values(TYPES)) {
  return [['tous', 'Tous · ' + types.length]].concat(
    NOMS.map(([cle, nom]) => [cle, nom, types.filter((t) => t === cle).length]).filter((o) => o[2]).map(([cle, nom, n]) => [cle, nom + ' · ' + n])
  )
}

export const filtreDepuisAdresse = (chemin) => (/\/sites\/?$/.test(chemin) ? 'sites' : /\/applications\/?$/.test(chemin) ? 'applications' : 'tous')
export const retenu = (choix, type) => choix === 'tous' || choix === type
