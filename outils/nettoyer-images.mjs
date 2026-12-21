// Retire les « Content Credentials » (C2PA) cachés dans les images du site : métadonnées invisibles, pixels intacts.
// Usage depuis la racine du projet :  node outils/nettoyer-images.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const DOSSIER = 'src/assets'
let svg = 0, png = 0, jpg = 0, gagne = 0

function pngSans(d) {
  const sortie = [d.subarray(0, 8)]
  let i = 8
  while (i < d.length) {
    const n = d.readUInt32BE(i)
    const type = d.toString('latin1', i + 4, i + 8)
    if (type !== 'caBX') sortie.push(d.subarray(i, i + 12 + n))
    i += 12 + n
  }
  return Buffer.concat(sortie)
}
function jpgSans(d) {
  const sortie = [d.subarray(0, 2)]
  let i = 2
  while (i < d.length) {
    if (d[i] !== 0xff) { sortie.push(d.subarray(i)); break }
    const m = d[i + 1]
    if (m === 0xda) { sortie.push(d.subarray(i)); break }
    const n = d.readUInt16BE(i + 2)
    const seg = d.subarray(i, i + 2 + n)
    i += 2 + n
    if (m === 0xeb && (seg.includes('c2pa') || seg.includes('JP'))) continue
    sortie.push(seg)
  }
  return Buffer.concat(sortie)
}
function parcourir(dossier) {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom)
    if (statSync(chemin).isDirectory()) { parcourir(chemin); continue }
    const ext = extname(nom).toLowerCase()
    const d = readFileSync(chemin)
    let n = null
    if (ext === '.svg') {
      const t = d.toString('utf8')
      const u = t.replace(/\s*<metadata>[\s\S]*?<\/metadata>/g, '').replace(/ xmlns:c2pa="[^"]*"/g, '')
      if (u !== t) { n = Buffer.from(u, 'utf8'); svg++ }
    } else if (ext === '.png' && d.includes('caBX')) { n = pngSans(d); png++ }
    else if ((ext === '.jpg' || ext === '.jpeg') && d.includes('c2pa')) { n = jpgSans(d); jpg++ }
    if (n) { gagne += d.length - n.length; writeFileSync(chemin, n) }
  }
}
parcourir(DOSSIER)
console.log(`Nettoyé : ${svg} SVG, ${png} PNG, ${jpg} JPG. Gagné ${(gagne / 1024 / 1024).toFixed(1)} Mo.`)
