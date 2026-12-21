// « Retour » d'une vraie application : revient à l'écran précédent s'il y en a un,
// sinon (page ouverte directement, lien partagé, rechargement) monte d'un niveau au lieu de ne rien faire.
function parent(chemin) {
  const p = chemin.replace(/\/+$/, '')
  if (p.startsWith('/projet')) return '/mon-espace'
  const segs = p.split('/').filter(Boolean)
  segs.pop()
  return segs.length ? '/' + segs.join('/') : '/'
}

export function retourSur(navigate) {
  const idx = window.history.state && typeof window.history.state.idx === 'number' ? window.history.state.idx : 0
  if (idx > 0) navigate(-1)
  else navigate(parent(window.location.pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '') || '/'), { replace: true })
}
