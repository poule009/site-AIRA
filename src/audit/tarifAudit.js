import { useLayoutEffect } from 'react'
import { lire } from '../stockage.js'

// Un audit = une tâche sur un appareil. « Les deux » appareils = 2 audits : 400 000 FCFA, 8 jours ouvrés.
// Les pages du parcours sont écrites pour un audit ; on ajuste ici les montants, le délai et l'appareil affiché.
const MOTIF = /(200|100)([\s\u00a0\u202f])000|\b5([\s\u00a0\u202f])jours/g
const doubler = (texte) => texte.replace(MOTIF, (m, n, espace, entre) => (n ? (n === '200' ? '400' : '200') + espace + '000' : '8' + entre + 'jours'))
const APPAREILS = { telephone: 'Téléphone', ordinateur: 'Ordinateur', deux: 'Les deux' }

export function useTarifAudit(chemin, bureau) {
  useLayoutEffect(() => {
    // La page de l'offre et l'exemple parlent d'un seul audit ; le formulaire téléphone gère lui-même son prix.
    if (/\/audit\/?$|\/exemple$/.test(chemin) || (!bureau && /\/produit$/.test(chemin))) return undefined
    const modifies = new Map()
    const ecrireTexte = (noeud, valeur) => {
      if (noeud.nodeValue === valeur) return
      modifies.set(noeud, { avant: noeud.nodeValue, apres: valeur })
      noeud.nodeValue = valeur
    }
    const restaurer = () => {
      modifies.forEach(({ avant, apres }, noeud) => { if (noeud.nodeValue === apres) noeud.nodeValue = avant })
      modifies.clear()
    }
    const appliquer = () => {
      const choix = lire('audit.appareil-choisi', '')
      const fiche = document.querySelector('.devisaudit__telephone-1, .bureauauditauditdevis__telephone-1')
      if (fiche?.firstChild && APPAREILS[choix]) ecrireTexte(fiche.firstChild, APPAREILS[choix])
      if (choix !== 'deux') { if (!fiche) restaurer(); return }
      const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let n = marcheur.nextNode(); n; n = marcheur.nextNode()) {
        if (modifies.get(n)?.apres === n.nodeValue) continue
        const valeur = doubler(n.nodeValue)
        if (valeur !== n.nodeValue) ecrireTexte(n, valeur)
      }
    }
    appliquer()
    const observateur = new MutationObserver(appliquer)
    observateur.observe(document.body, { subtree: true, childList: true, characterData: true })
    return () => { observateur.disconnect(); restaurer() }
  }, [chemin, bureau])
}
