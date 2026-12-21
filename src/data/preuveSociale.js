// EXEMPLE pour la démonstration : entreprises, noms et avis fictifs.
// À remplacer par de vrais retours clients avant une mise en ligne réelle.
import imgKer from '../assets/img/preuve-ker.webp'
import imgWer from '../assets/img/preuve-wer.webp'
import imgJang from '../assets/img/preuve-jang.webp'

export const AVIS = [
  { init: 'A', nom: 'Awa Diop', role: 'Cheffe de produit, Baobab Tech', texte: 'Nos développeurs ont reçu des écrans complets, cas limites compris. Zéro aller-retour.', img: imgKer, alt: 'Écran d’accueil de la boutique Kër', fond: 'var(--neutres-beige)', projet: 'SITE E-COMMERCE · KËR', ton: 'rose' },
  { init: 'M', nom: 'Moussa Ndiaye', role: 'CTO, Teranga Labs', texte: 'Le devis est arrivé en deux jours et le prix final n’a pas bougé d’un franc.', img: imgWer, alt: 'Page d’accueil du site Wér', fond: 'var(--mobile-v2-gris-fond)', projet: 'SITE SANTÉ · WÉR', ton: 'encre' },
  { init: 'F', nom: 'Fatou Sarr', role: 'Fondatrice, Kora Mobile', texte: 'Le test avant le code nous a évité de développer le mauvais parcours.', img: imgJang, alt: 'Écran de l’application Jàng', fond: 'var(--marque-rose-clair)', projet: 'APPLICATION · JÀNG', ton: 'gris' },
]
