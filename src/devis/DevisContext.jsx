import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { envoyerDemande } from './envoi.js'

// Catalogue : noms et prix repris tels quels de la maquette (écrans « Composez votre site / application »).
export const CATALOGUE = {
  site: {
    unite: ['page', 'pages'],
    titre: 'Composez votre site.',
    sous: 'Touchez les pages dont vous avez besoin.',
    autre: '+ Une autre page',
    items: [
      { id: 'accueil', nom: 'Accueil', prix: 50000 },
      { id: 'services', nom: 'Services', prix: 50000 },
      { id: 'reservation', nom: 'Réservation', prix: 90000 },
      { id: 'confirmation', nom: 'Confirmation', prix: 25000 },
      { id: 'contact', nom: 'Contact', prix: 25000 },
      { id: 'a-propos', nom: 'À propos', prix: 25000 },
    ],
    defaut: ['accueil', 'services', 'reservation', 'contact'],
    delaiDefaut: 'dès 6 jours ouvrés',
    modifier: 'Modifier mes pages',
    note: 'Une page ajoutée ensuite aura son propre devis.',
  },
  application: {
    unite: ['écran', 'écrans'],
    titre: 'Composez votre application.',
    sous: 'Touchez les écrans dont vous avez besoin.',
    autre: '+ Un autre écran',
    items: [
      { id: 'connexion', nom: 'Connexion', prix: 25000 },
      { id: 'accueil', nom: 'Accueil', prix: 50000 },
      { id: 'fiche-detail', nom: 'Fiche détail', prix: 50000 },
      { id: 'reservation', nom: 'Réservation', prix: 90000 },
      { id: 'paiement', nom: 'Paiement', prix: 90000 },
      { id: 'confirmation', nom: 'Confirmation', prix: 25000 },
      { id: 'messagerie', nom: 'Messagerie', prix: 90000 },
      { id: 'profil', nom: 'Profil', prix: 50000 },
    ],
    defaut: ['connexion', 'accueil', 'fiche-detail', 'reservation', 'confirmation'],
    delaiDefaut: 'dès 7 jours ouvrés',
    modifier: 'Modifier mes écrans',
    note: 'Un écran ajouté ensuite aura son propre devis.',
  },
}

const TESTS = 160000

export const fcfa = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const plur = (n, mot) => (n > 1 ? mot + 's' : mot)

const ETAT_INITIAL = {
  type: 'site',
  selection: { site: CATALOGUE.site.defaut, application: CATALOGUE.application.defaut },
  extras: { site: [], application: [] },
  proposition: { site: false, application: false },
  version: 'mobile',
  options: { tests: false, recherche: false },
  description: { site: '', application: '' },
  contact: { prenom: '', canal: 'whatsapp', numero: '', email: '' },
}

const Ctx = createContext(null)

export function DevisProvider({ children }) {
  const [etat, setEtat] = useState(ETAT_INITIAL)
  const maj = useCallback((patch) => setEtat((e) => ({ ...e, ...(typeof patch === 'function' ? patch(e) : patch) })), [])
  const valeur = useMemo(() => ({ etat, maj }), [etat, maj])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

const useEtat = () => useContext(Ctx)

function calculs(etat, kind) {
  const cat = CATALOGUE[kind]
  const choisis = cat.items.filter((i) => etat.selection[kind].includes(i.id))
  const nombre = choisis.length
  const base = choisis.reduce((s, i) => s + i.prix, 0)
  const version = kind === 'site' ? etat.version : 'mobile'
  const factor = version === 'deux' ? 2 : 1
  const cats = { simple: 0, standard: 0, complexe: 0 }
  choisis.forEach((i) => {
    if (i.prix === 25000) cats.simple += 1
    else if (i.prix === 50000) cats.standard += 1
    else cats.complexe += 1
  })
  const memeQueDefaut =
    nombre === cat.defaut.length && cat.defaut.every((id) => etat.selection[kind].includes(id))
  return { cat, choisis, nombre, base, version, factor, cats, memeQueDefaut }
}

export function useCompo(kind) {
  const { etat, maj } = useEtat()
  const navigate = useNavigate()
  const [autreOuvert, setAutreOuvert] = useState(false)
  const k = calculs(etat, kind)
  const extras = etat.extras[kind]
  const rangees = []
  for (let i = 0; i < extras.length; i += 2) rangees.push(extras.slice(i, i + 2))

  return {
    etiquettes: { titre: k.cat.titre, sous: k.cat.sous, autre: k.cat.autre },
    proposition: etat.proposition[kind],
    est: (id) => etat.selection[kind].includes(id),
    basculer: (id) =>
      maj((e) => ({
        type: kind,
        selection: {
          ...e.selection,
          [kind]: e.selection[kind].includes(id) ? e.selection[kind].filter((x) => x !== id) : [...e.selection[kind], id],
        },
      })),
    nombre: k.nombre,
    nombreLibelle: `${k.nombre} ${plur(k.nombre, k.cat.unite[0])}`,
    // Délai : celui de la maquette pour la sélection de départ, plus 1 jour ouvré par écran ou page ajouté (3 jours de plus pour les deux versions d'un site).
    delai: k.memeQueDefaut
      ? k.cat.delaiDefaut
      : k.nombre
        ? `dès ${parseInt(k.cat.delaiDefaut.replace(/\D/g, ''), 10) + Math.max(0, k.nombre - k.cat.defaut.length) + (k.version === 'deux' ? 3 : 0)} jours ouvrés`
        : '',
    total: fcfa(k.base),
    extrasRangees: rangees,
    autreOuvert,
    ouvrirAutre: () => setAutreOuvert(true),
    fermerAutre: () => setAutreOuvert(false),
    ajouterAutre: (nom) => {
      maj((e) => ({ extras: { ...e.extras, [kind]: [...e.extras[kind], { id: `${Date.now()}-${e.extras[kind].length}`, nom }] } }))
      setAutreOuvert(false)
    },
    retirerAutre: (id) => maj((e) => ({ extras: { ...e.extras, [kind]: e.extras[kind].filter((x) => x.id !== id) } })),
    continuer: () => {
      maj({ type: kind })
      navigate('/devis/votre-devis')
    },
    retour: () => navigate('/devis'),
    aide: () => navigate('/aide'),
    aideChoix: () => navigate(`/devis/aide/${kind}`),
  }
}

export function useDevis() {
  const { etat, maj } = useEtat()
  const navigate = useNavigate()
  const kind = etat.type
  const k = calculs(etat, kind)
  const [feuille, setFeuille] = useState(null)
  const base = k.base * k.factor
  const total = base + (etat.options.tests ? TESTS : 0)
  const parts = []
  if (k.cats.simple) parts.push(`${k.cats.simple} ${plur(k.cats.simple, 'simple')}`)
  if (k.cats.standard) parts.push(`${k.cats.standard} ${plur(k.cats.standard, 'standard')}`)
  if (k.cats.complexe) parts.push(`${k.cats.complexe} ${plur(k.cats.complexe, 'complexe')}`)
  const versionTxt = { mobile: 'version mobile', ordinateur: 'version ordinateur', deux: 'versions mobile et ordinateur' }[k.version]

  return {
    kind,
    total: fcfa(total),
    base,
    resume: [`${k.nombre} ${plur(k.nombre, k.cat.unite[0])} · ${versionTxt}`, parts.join(' · ')],
    version: k.version,
    setVersion: (v) => maj({ version: v }),
    libelleModifier: k.cat.modifier,
    noteFinale: k.cat.note,
    options: etat.options,
    contact: etat.contact,
    feuille,
    fermer: () => setFeuille(null),
    ouvrirOptions: () => setFeuille('options'),
    ouvrirPrix: () => setFeuille('prix'),
    appliquerOptions: (o) => {
      maj({ options: o })
      setFeuille(null)
    },
    modifier: () => navigate(`/devis/${kind}`),
    retour: () => navigate(`/devis/${kind}`),
    aide: () => navigate('/aide'),
    continuer: () => setFeuille('coordonnees'),
    verifier: () => navigate('/devis/verification'),
    majContact: (champ, v) => maj((e) => ({ contact: { ...e.contact, [champ]: v } })),
    valider: () => {
      envoyerDemande('devis', { genre: kind, resume: [`${k.nombre} ${plur(k.nombre, k.cat.unite[0])} · ${versionTxt}`, parts.join(' · ')].filter(Boolean).join(' | '), total: fcfa(total), options: etat.options, contact: etat.contact })
      setFeuille('confirmation')
    },
    modifierContact: () => setFeuille('coordonnees'),
    suivre: () => navigate('/connexion', { state: { canal: etat.contact.canal, valeur: etat.contact.canal === 'whatsapp' ? etat.contact.numero : etat.contact.email } }),
  }
}

// Zone de description (« Aide au choix ») : saisie + dictée vocale quand le navigateur la propose.
export function useEcoute(c) {
  const { etat, maj } = useEtat()
  const kind = etat.type
  const [ecoute, setEcoute] = useState(false)
  const rec = useRef(null)
  const texte = etat.description[kind]
  const setTexte = (t) => maj((e) => ({ description: { ...e.description, [kind]: t } }))

  useEffect(() => () => rec.current?.stop?.(), [])

  const parler = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (ecoute) {
      rec.current?.stop?.()
      setEcoute(false)
      return
    }
    if (!SR) return
    const r = new SR()
    r.lang = 'fr-FR'
    r.interimResults = false
    r.onresult = (ev) => {
      const dit = Array.from(ev.results).map((x) => x[0].transcript).join(' ')
      maj((e) => ({ description: { ...e.description, [e.type]: (e.description[e.type] ? e.description[e.type] + ' ' : '') + dit } }))
    }
    r.onend = () => setEcoute(false)
    r.onerror = () => setEcoute(false)
    rec.current = r
    setEcoute(true)
    r.start()
  }
  return { texte, setTexte, ecoute, parler }
}

// Navigation propre à l'étape « Aide au choix ».
export function useAide(kind) {
  const { etat, maj } = useEtat()
  const navigate = useNavigate()
  return {
    type: etat.type,
    retourAide: () => navigate(`/devis/${kind}`),
    aide: () => navigate('/aide'),
    lancerIA: () => {
      maj({ type: kind })
      navigate(`/devis/aide/${kind}/attente`)
    },
    // Pas d'IA branchée : on propose la liste de départ de la maquette, modifiable.
    proposer: () => {
      maj((e) => ({ type: kind, selection: { ...e.selection, [kind]: CATALOGUE[kind].defaut }, proposition: { ...e.proposition, [kind]: true } }))
      navigate(`/devis/${kind}`, { replace: true })
    },
  }
}
