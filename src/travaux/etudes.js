import jangParler from '../assets/img/27efb4bfa9.webp'
import jangCarte from '../assets/img/3768609ee9.webp'
import jangCours from '../assets/img/ff7442b3f1.webp'
import kerAccueil from '../assets/img/7e0f02ab02.webp'
import kerBienvenue from '../assets/img/7e18b13813.webp'
import kerProduit from '../assets/img/8fea62dd96.webp'
import werImg from '../assets/img/067f4cf2cb.webp'
import yoonSuivi from '../assets/img/32a078127b.webp'
import yoonColis from '../assets/img/a1499c79f3.webp'
import ndawalImg from '../assets/img/19bfd5481f.webp'
import nattGroupe from '../assets/img/e1ec4af1f9.webp'
import nattNouveau from '../assets/img/1674f3053d.webp'

// [fichier, largeur, hauteur]
const JP = [jangParler, 640, 1392], JC = [jangCarte, 640, 1392], JQ = [jangCours, 640, 1392]
const KA = [kerAccueil, 640, 1392], KB = [kerBienvenue, 640, 1392], KP = [kerProduit, 640, 1392]
const WE = [werImg, 1431, 981], ND = [ndawalImg, 1431, 981]
const YS = [yoonSuivi, 644, 1399], YC = [yoonColis, 644, 1399]
const NG = [nattGroupe, 644, 1399], NN = [nattNouveau, 644, 1399]

export const ORDRE = ['jang', 'ker', 'wer', 'yoon', 'ndawal', 'natt']

export const ETUDES = {
  jang: {
    slug: 'jang-ia', nom: 'Jàng IA', teinte: '#dce0f2', hero: [JC, JP],
    accroche: 'Apprendre l’IA en wolof et en français, de la première leçon à l’espace des formateurs.',
    projet: 'Une application qui explique l’IA simplement à des adultes qui n’aiment pas lire.',
    fiche: [['Rôle', 'UI designer et graphiste'], ['Année', '2026'], ['Outils', 'Figma, Miro, Illustrator'], ['Client', 'Projet de formation Simplon']],
    defi: ['L’IA impressionne avant même qu’on l’essaie.', 'Elle est déjà dans le quotidien, mais beaucoup d’adultes la tiennent à distance : ils s’en méfient ou la jugent trop technique.'],
    parcours: ['De la leçon à la conversation.', [['Choisir', JC], ['Apprendre', JQ], ['Demander', JP]]],
    ecrans: [
      { sur: 'Écran 1 · Mes leçons', titre: 'Un chemin à suivre, leçon après leçon.', image: JC, fond: '#dce0f2', details: [
        [[0, 300, 640, 245], 'Une étape ouverte à la fois', 'Le cours, puis l’exercice, puis le badge : on sait toujours quoi faire ensuite.'],
        [[0, 1250, 640, 112], 'Quatre entrées', 'Leçons, Jàng, Créer, Profil.']] },
      { sur: 'Écran 2 · Le cours', titre: 'Et si on l’expliquait comme un voisin le ferait ?', image: JQ, fond: '#222c66', details: [
        [[0, 655, 640, 235], 'Pas de mauvaise réponse', 'On répond d’un geste, et on en parle juste après.']] },
      { sur: 'Écran 3 · Parler à Jàng', titre: 'Une voix qui répond.', texte: 'Jàng lui répond à voix haute, en wolof comme en français.', image: JP, fond: '#f2f2f7', details: [
        [[0, 575, 640, 370], 'Des questions déjà prêtes', 'Trois exemples pour oser poser la première.'],
        [[0, 1150, 640, 215], 'Pas de longs textes', 'Il parle, Jàng écoute et lui répond.']] },
    ],
    couleurs: ['Des couleurs franches et amicales.', [['#222c66', 'Nuit', 'Titres, fonds', true], ['#334185', 'Indigo', 'Cours', true], ['#fcb627', 'Soleil', 'Actions'], ['#faf8f4', 'Crème', 'Fonds']]],
    resultat: ['Une identité, des maquettes et un back-office.', 'Recherche en équipe auprès de 7 personnes, parcours simplifié après les retours du formateur, maquettes mobiles en trois versions et back-office en deux versions.'],
  },
  ker: {
    slug: 'ker', nom: 'Kër', teinte: '#dcc6ae', hero: [KB, KA],
    accroche: 'Une boutique de meubles à Dakar, du catalogue au panier.',
    projet: 'Choisir ses meubles depuis son téléphone, et se les faire livrer à Dakar.',
    fiche: [['Rôle', 'UI designer'], ['Année', '2026'], ['Outil', 'Figma'], ['Livrables', '6 écrans, design system, prototype']],
    defi: ['Un meuble ne s’achète pas les yeux fermés.', 'À distance, on ne peut ni le toucher ni le mesurer. L’application doit montrer la matière, la taille, le prix et la livraison avant de commander.'],
    parcours: ['De la découverte au panier.', [['Découvrir', KB], ['Chercher', KA], ['Choisir et ajouter', KP]]],
    ecrans: [
      { sur: 'Écran 1 · Bienvenue', titre: 'La maison d’abord, le meuble ensuite.', texte: 'Un salon entier plutôt qu’un produit seul : on se projette chez soi dès la première seconde. Un seul bouton principal.', image: KB, fond: '#443125' },
      { sur: 'Écran 2 · Accueil', titre: 'On cherche comme on habite : pièce par pièce.', image: KA, fond: '#dcc6ae', details: [
        [[0, 204, 640, 197], 'Recherche et pièces', 'La barre de recherche pour qui sait ce qu’il veut, les pièces pour qui se promène.'],
        [[0, 1270, 640, 98], 'Navigation à quatre entrées', 'Accueil, catalogue, favoris, profil : toujours à portée du pouce.']] },
      { sur: 'Écran 3 · Fiche produit', titre: 'Tout savoir avant de commander.', image: KP, fond: '#f2f2f7', details: [
        [[0, 704, 640, 255], 'Tissu, dimensions, matière', 'Ce qu’on demanderait à un vendeur, visible sans chercher.'],
        [[0, 1096, 640, 86], 'La livraison annoncée d’emblée', 'Le délai et le prix apparaissent avant l’ajout au panier.'],
        [[0, 1229, 640, 127], 'Un seul geste pour ajouter', 'La quantité et le bouton côte à côte, fixés en bas.']] },
    ],
    couleurs: ['Les couleurs d’un intérieur chaleureux.', [['#b4562f', 'Terre cuite', 'Actions, prix', true], ['#443125', 'Bois', 'Ambiance', true], ['#f7f2e8', 'Crème', 'Fonds'], ['#f1e3c6', 'Sable', 'Informations']]],
    resultat: ['Un prototype qu’on parcourt comme une vraie application.', 'Six écrans reliés, du catalogue à la fiche produit et au panier, appuyés sur un design system commun.'],
  },
  wer: {
    slug: 'wer', nom: 'Wér', teinte: '#bfe6e2', hero: [WE], site: true,
    accroche: 'Le site d’un cabinet de santé, de la présentation à la prise de rendez-vous.',
    projet: 'Présenter un cabinet de santé et laisser les patients prendre rendez-vous sans téléphoner.',
    fiche: [['Rôle', 'UI designer'], ['Année', '2026'], ['Outil', 'Figma'], ['Livrables', 'Site ordinateur, site mobile, composants']],
    defi: ['Un site de santé doit rassurer.', 'Trouver un médecin, voir les créneaux libres et réserver en quelques clics : peu à lire, une seule action principale.'],
    parcours: ['Du besoin au rendez-vous.', [['S’informer', WE, [46, 150, 750, 560]], ['Choisir un créneau', WE, [770, 195, 565, 420]], ['Trouver un service', WE, [46, 725, 440, 330]]]],
    ecrans: [
      { sur: 'La page d’accueil', titre: 'Les créneaux dès l’accueil.', texte: 'Le visiteur voit les prochains horaires sans chercher.', image: WE, fond: '#bfe6e2', details: [
        [[770, 195, 565, 465], 'Jour, heure, rendez-vous', 'Trois gestes, au même endroit.'],
        [[46, 725, 1340, 245], 'Trois services, trois couleurs douces', 'Médecine générale, pédiatrie et analyses se reconnaissent d’un regard.']] },
      { sur: 'Sur téléphone', titre: 'Un site pensé aussi pour le téléphone.', texte: 'La version mobile reprend les mêmes gestes, en plus compact.' },
    ],
    couleurs: ['Des couleurs apaisantes.', [['#0f7c87', 'Sarcelle', 'Actions', true], ['#0d2f35', 'Encre', 'Titres', true], ['#e6f4f3', 'Menthe', 'Fonds'], ['#ffe9d9', 'Pêche', 'Services']]],
    resultat: ['Un même site, sur ordinateur et sur téléphone.', 'Maquette du site ordinateur, maquette du site mobile, composants et couleurs réutilisables.'],
  },
  yoon: {
    slug: 'yoon', nom: 'Yoon', teinte: '#ffe39a', hero: [YC, YS],
    accroche: 'Une application de suivi de livraison, de la commande à la réception.',
    projet: 'Suivre une commande en direct et retrouver tous ses colis au même endroit.',
    fiche: [['Rôle', 'UI designer'], ['Année', '2026'], ['Outil', 'Figma'], ['Livrables', 'Écrans mobiles, composants, prototype']],
    defi: ['Attendre sans savoir, c’est le plus long.', 'Où est le livreur, quand arrive le colis ? Un suivi clair réduit l’attente et les appels.'],
    parcours: ['De l’envoi à la réception.', [['Mes colis', YC], ['Suivre', YS]]],
    ecrans: [
      { sur: 'Écran 1 · Suivi en direct', titre: 'L’heure d’arrivée en grand.', texte: 'C’est la première question de l’utilisateur : elle a la première place.', image: YS, fond: '#ffe39a', details: [
        [[0, 880, 644, 265], 'Où en est le colis', 'L’heure, puis les quatre étapes : commandé, préparé, en route, reçu.'],
        [[0, 80, 644, 520], 'Une carte, pas un tableau', 'Le trajet se lit d’un coup d’œil, sans tableau de statuts.']] },
      { sur: 'Écran 2 · Mes colis', titre: 'Tous les colis au même endroit.', texte: 'Un seul écran pour retrouver chaque commande et son état.', image: YC, fond: '#f2f2f7', details: [
        [[0, 190, 644, 310], 'Le colis en route d’abord', 'Ce qui arrive aujourd’hui passe avant l’historique.']] },
    ],
    couleurs: ['Nuit et jaune, pour lire vite.', [['#111827', 'Nuit', 'Cartes, titres', true], ['#fdc530', 'Jaune', 'Actions, avancée'], ['#fbfaf7', 'Crème', 'Fonds'], ['#fff1c9', 'Paille', 'Repères']]],
    resultat: ['Une information qui change vite, lisible tout de suite.', 'Écrans mobiles, composants et couleurs réutilisables, réunis dans un prototype Figma.'],
  },
  ndawal: {
    slug: 'ndawal', nom: 'Ndawal', teinte: '#e9c99b', hero: [ND], site: true,
    accroche: 'Le site d’un restaurant, de la découverte du menu à la réservation.',
    projet: 'Faire découvrir la carte d’un restaurant et réserver une table sans appeler.',
    fiche: [['Rôle', 'UI designer'], ['Année', '2026'], ['Outil', 'Figma'], ['Livrables', 'Site ordinateur, site mobile, composants']],
    defi: ['Donner faim avant de demander quoi que ce soit.', 'Voir le menu, avoir envie, puis réserver en quelques champs : pour un restaurant, le site est une vitrine.'],
    parcours: ['De l’envie à la table.', [['Avoir envie', ND, [820, 150, 570, 450]], ['Choisir', ND, [20, 725, 440, 250]], ['Réserver', ND, [50, 505, 370, 140]]]],
    ecrans: [
      { sur: 'La page d’accueil', titre: 'Le menu avant tout.', texte: 'Les plats sont au cœur de la page, avant toute information pratique.', image: ND, fond: '#e9c99b', details: [
        [[0, 100, 920, 560], 'Une promesse et un bouton', 'On comprend la cuisine et on sait où réserver.'],
        [[0, 700, 1431, 281], 'Les plats et leurs prix', 'Lisibles sans ouvrir un autre fichier.']] },
      { sur: 'La réservation', titre: 'Une réservation en quelques champs.', texte: 'Date, nombre de personnes, heure : rien de plus.' },
      { sur: 'Sur téléphone', titre: 'Le même site sur téléphone.', texte: 'La version mobile garde le menu et la réservation à portée de pouce.' },
    ],
    couleurs: ['Les couleurs d’une table à midi.', [['#3b130e', 'Brun', 'Fonds, titres', true], ['#f2a33a', 'Safran', 'Actions'], ['#fbf3e4', 'Crème', 'Menu'], ['#a34a18', 'Épice', 'Prix', true]]],
    resultat: ['Une vitrine qui mène à la réservation.', 'Maquette du site ordinateur, maquette du site mobile, composants et couleurs.'],
  },
  natt: {
    slug: 'natt', nom: 'Natt', teinte: '#bfd9cc', hero: [NN, NG],
    accroche: 'Une application de tontine, de la création du groupe au suivi des cotisations.',
    projet: 'Créer un groupe, suivre les cotisations de chacun et savoir à qui revient le tour.',
    fiche: [['Rôle', 'UI designer'], ['Année', '2026'], ['Outil', 'Figma'], ['Livrables', 'Écrans mobiles, composants, prototype']],
    defi: ['La confiance d’un groupe tient à la transparence.', 'Beaucoup de tontines se gèrent encore avec un cahier ou un groupe de discussion : qui a cotisé, quand, combien ?'],
    parcours: ['Créer, inviter, cotiser.', [['Créer le groupe', NN], ['Suivre', NG]]],
    ecrans: [
      { sur: 'Écran 1 · Mon groupe', titre: 'Le montant du groupe en premier.', texte: 'Le chiffre qui compte est le premier que l’on voit.', image: NG, fond: '#bfd9cc', details: [
        [[0, 690, 644, 510], 'Qui a cotisé, d’un coup d’œil', 'Un repère visuel par membre, sans lire de tableau.']] },
      { sur: 'Écran 2 · Nouveau groupe', titre: 'Créer un groupe en peu d’étapes.', texte: 'Le formulaire ne demande que l’essentiel.', image: NN, fond: '#f2f2f7', details: [
        [[0, 290, 644, 410], 'Montant et rythme', 'On écrit la somme, on touche le rythme.']] },
    ],
    couleurs: ['Le vert d’une caisse qui tient.', [['#0f5b46', 'Forêt', 'En-tête, actions', true], ['#d8f26a', 'Citron', 'Avancée'], ['#f4f1e8', 'Crème', 'Fonds'], ['#f6cba8', 'Argile', 'Membres']]],
    resultat: ['Un suivi que tout le groupe peut lire.', 'Écrans mobiles, composants et couleurs, réunis dans un prototype Figma.'],
  },
}
