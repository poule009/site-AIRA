// Le site peut être servi dans un sous-dossier (GitHub Pages : /site-AIRA/). BASE vaut '' à la racine.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
export const sansBase = (h) => (BASE && h && h.startsWith(BASE) ? h.slice(BASE.length) || '/' : h)
export const avecBase = (p) => BASE + p
