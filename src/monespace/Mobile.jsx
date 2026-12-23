import Icone from '../components/Icone.jsx'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { donnees, infos } from './donnees.js'
import { deconnecter } from '../devis/compte.js'
import { messageDePaiement, payer } from '../devis/paiement.js'
import { ecrire, lire } from '../stockage.js'
import './mobile.css'

/* Version téléphone de Mon espace, d'après le canevas « Mon espace AIRA, version mobile ». */
const st = (s) => Object.fromEntries(s.split(';').filter((p) => p.trim()).map((p) => { const i = p.indexOf(':'); return [p.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), p.slice(i + 1).trim()] }))
const CLE = 'espace.etat'
const ORDER = ['envoyee', 'devis', 'acompte', 'maquettes', 'valider', 'prototype', 'solde', 'termine']
const pill = 'display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;text-align:center;border-radius:999px;font-size:16px;font-weight:600;padding:0 16px;'
const S = {
  prim: st(pill + 'min-height:56px;border:0;background:#d81e5b;color:#fff;font-size:17px'),
  sec: st(pill + 'min-height:52px;border:1.5px solid #1c1220;background:transparent;color:#1c1220'),
  secB: st(pill + 'min-height:52px;border:1.5px solid #1c1220;background:#fff;color:#1c1220'),
  lab: st("margin:0;font-family:'Chakra Petch',sans-serif;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#6e6470"),
  h1: st("margin:0 0 6px;font-family:'Kalnia',Georgia,serif;font-weight:400;font-size:30px;line-height:1.1"),
  area: st('box-sizing:border-box;width:100%;padding:14px 16px;border:1.5px solid #cfc8d6;border-radius:16px;background:#fff;font-size:16px;line-height:22px;color:#1c1220;resize:none'),
  inp: st('box-sizing:border-box;width:100%;min-height:52px;padding:0 16px;border:1.5px solid #cfc8d6;border-radius:16px;background:#fff;font-size:16px;color:#1c1220'),
  card: st('margin-top:14px;background:#fff;border-radius:24px;padding:20px'),
  p15: st('margin:0 0 14px;font-size:15px;line-height:21px;color:#6e6470'),
  lien: st('display:block;margin:6px auto 0;min-height:48px;padding:0 12px;border:0;background:none;font-size:15px;font-weight:600;color:#6e6470'),
}
const ETATS = {
  envoyee: { cur: 1, b: 'En cours d’étude', bg: '#fbe8ee', c: '#a1123f', t: 'Nous étudions votre demande.', x: 'Elle est bien reçue. Nous revenons vers vous sur WhatsApp avec un devis détaillé.', c1: 'Compléter ma demande', a1: { o: 'echanges' } },
  devis: { cur: 1, b: 'Devis à valider', bg: '#1c1220', c: '#fff', t: 'Votre devis est prêt.', x: 'Prenez le temps de le lire. Rien ne démarre sans votre accord.', c1: 'Accepter le devis', a1: { e: 'acompte', t: 'Devis accepté. Place à l’acompte.' }, c2: 'Voir le devis détaillé', a2: { v: 'devis' }, d: ['Votre devis', '650 000', 'Acompte 325 000 · Solde 325 000. Valable jusqu’au 4 janvier.'] },
  acompte: { cur: 2, b: 'Acompte à régler', bg: '#1c1220', c: '#fff', t: 'Un dernier pas avant le lancement.', x: 'L’acompte permet de réserver votre place dans notre planning.', c1: 'Payer l’acompte · 325 000 FCFA', a1: { v: 'paiement' }, c2: 'Revoir le devis', a2: { v: 'devis' }, d: ['Acompte à régler', '325 000', '50 % du devis. Paiement sécurisé.'] },
  maquettes: { cur: 3, b: 'Maquettes en cours', bg: '#fbe8ee', c: '#a1123f', t: 'Vos maquettes sont en cours.', x: 'Acompte reçu, merci. L’équipe dessine vos écrans. Vous serez prévenue dès qu’ils sont prêts.', c1: 'Écrire à l’équipe', a1: { o: 'echanges' }, c2: 'Voir mon reçu', a2: { o: 'documents' } },
  valider: { cur: 3, b: 'Maquettes à valider', bg: '#1c1220', c: '#fff', t: 'Vos maquettes sont prêtes.', x: 'Regardez chaque écran à votre rythme. Validez, ou demandez des retouches.', c1: 'Voir les maquettes', a1: { v: 'maquettes' }, c2: 'Valider les maquettes', a2: { e: 'prototype', t: 'Maquettes validées. Le prototype démarre.' } },
  prototype: { cur: 3, b: 'Prototype à valider', bg: '#1c1220', c: '#fff', t: 'Votre prototype est cliquable.', x: 'Testez-le comme un vrai visiteur. Dites-nous si quelque chose vous gêne.', c1: 'Ouvrir le prototype', a1: { v: 'prototype' }, c2: 'Valider le prototype', a2: { e: 'solde', t: 'Prototype validé. Dernière étape : le solde.' } },
  solde: { cur: 4, b: 'Solde à régler', bg: '#1c1220', c: '#fff', t: 'Dernière étape : le solde.', x: 'Réglez le solde pour recevoir tous vos fichiers.', c1: 'Régler le solde · 325 000 FCFA', a1: { v: 'paiement' }, c2: 'Voir le détail', a2: { o: 'paiements' }, d: ['Solde à régler', '325 000', 'Les 50 % restants. Fichiers livrés dès réception.'] },
  termine: { cur: 5, b: 'Terminée', bg: '#e4f3ea', c: '#17613c', t: 'Votre projet est livré.', x: 'Merci pour votre confiance. Tous vos fichiers sont disponibles.', c1: 'Télécharger tout (ZIP)', a1: { dl: 1 }, c2: 'Laisser un avis', a2: { t: 'Merci ! L’avis s’ouvrira ici.' } },
  refusee: { cur: -1, b: 'Clôturée', bg: '#efeaf2', c: '#4a4050', t: 'Cette demande est clôturée.', x: 'Elle n’ira pas plus loin. Vous pouvez en lancer une nouvelle quand vous voulez.', c1: 'Nouvelle demande', a1: { v: 'nouveau' }, c2: 'Nous écrire', a2: { o: 'echanges' } },
}
// Montants des étapes : ceux de la demande en cours.
const montants = (e, I) => JSON.parse(JSON.stringify(e).replaceAll('650 000', I.total).replaceAll('325 000', I.moitie))
const ETATS_AUDIT = {
  devis: (I) => ({ b: 'Accord à donner', t: 'Votre audit est confirmé.', x: 'Le prix est fixe. Rien ne démarre sans votre accord.', c1: 'Accepter', c2: 'Voir le détail', a1: { e: 'acompte', t: 'Merci. Place à l’acompte.' }, d: ['Votre audit', I.total, `Acompte ${I.moitie} · Solde ${I.moitie}.`] }),
  acompte: (I) => ({ c1: `Payer l’acompte · ${I.moitie} FCFA`, c2: 'Revoir le détail', d: ['Acompte à régler', I.moitie, '50 % du prix. Paiement sécurisé.'] }),
  maquettes: () => ({ b: 'Audit en cours', t: 'Votre audit est en cours.', x: 'Acompte reçu, merci. L’équipe vérifie votre parcours. Vous serez prévenu dès que le rapport est prêt.' }),
  solde: (I) => ({ t: 'Votre rapport est prêt.', x: 'Réglez le solde pour le recevoir.', c1: `Régler le solde · ${I.moitie} FCFA`, d: ['Solde à régler', I.moitie, 'Les 50 % restants. Rapport envoyé dès réception.'] }),
  termine: () => ({ t: 'Votre rapport est livré.', x: 'Merci pour votre confiance. Votre rapport est disponible.', c1: 'Télécharger le rapport' }),
}
const TABS = [['projet', 'Projet', 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'], ['echanges', 'Échanges', 'M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z'], ['paiements', 'Paiements', 'M3 7h18v12H3zM3 11h18M7 15h3'], ['documents', 'Documents', 'M7 3h8l4 4v14H7zM14 3v5h5']]
const NOMS = ['Demande', 'Devis', 'Acompte', 'Maquettes', 'Livraison']
const BACK = { devisModifier: { v: 'devis' }, devisRefuser: { v: 'devis' }, retouches: { v: 'maquettes' }, paiementEchec: { v: 'paiement' } }
const BACK_LABEL = { devisModifier: 'Retour au devis', devisRefuser: 'Retour au devis', retouches: 'Retour aux maquettes' }
const DL = 'Le téléchargement sera actif quand le site sera relié au serveur.'

const Pdf = ({ t }) => <span style={st('flex:0 0 auto;padding:4px 10px;border-radius:8px;background:#fbe8ee;color:#a1123f;font-size:13px;font-weight:600')}>{t}</span>
const LigneDoc = ({ nom, sous, type, go, op = 1, bg = '#fff', bord = 'border:0' }) => (
  <button type="button" onClick={go} style={st(`display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:68px;margin-bottom:10px;padding:0 20px;${bord};border-radius:20px;background:${bg};text-align:left;color:#1c1220;opacity:${op}`)}>
    <span><span style={st('display:block;font-size:16px;font-weight:600')}>{nom}</span><span style={st('display:block;margin-top:2px;font-size:14px;color:#6e6470')}>{sous}</span></span><Pdf t={type} />
  </button>
)
const Puces = ({ liste, val, on, flex }) => liste.map((t) => (
  <button key={t} type="button" aria-pressed={val === t} onClick={() => on(t)} style={st(`min-height:44px;padding:0 16px;border-radius:999px;font-size:15px;font-weight:600;border:1.5px solid ${val === t ? '#d81e5b' : '#cfc8d6'};background:${val === t ? '#fbe8ee' : '#fff'};color:${val === t ? '#a1123f' : '#1c1220'}${flex ? ';flex:1 1 0;display:flex;align-items:center;justify-content:center' : ''}`)}>{t}</button>
))
const Radios = ({ liste, val, on }) => liste.map((t) => (
  <button key={t} type="button" aria-pressed={val === t} onClick={() => on(t)} style={st(`display:flex;align-items:center;gap:12px;width:100%;min-height:56px;margin-bottom:8px;padding:0 16px;box-sizing:border-box;border-radius:16px;font-size:16px;font-weight:600;text-align:left;border:1.5px solid ${val === t ? '#d81e5b' : '#e3e3e8'};background:${val === t ? '#fbe8ee' : '#fff'};color:#1c1220`)}>
    <span style={st(`flex:0 0 auto;width:20px;height:20px;border-radius:10px;box-sizing:border-box;border:2px solid ${val === t ? '#d81e5b' : '#cfc8d6'};background:${val === t ? 'radial-gradient(#d81e5b 45%,#fbe8ee 50%)' : '#fff'}`)} />{t}
  </button>
))
const Retour = ({ onClick, label }) => (
  <button type="button" onClick={onClick} style={st('display:flex;align-items:center;gap:6px;min-height:44px;margin:-8px 0 4px -8px;padding:0 12px 0 6px;border:0;background:none;font-size:15px;font-weight:600;color:#1c1220')}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>{label}
  </button>
)

export default function MonEspaceMobile() {
  const navigate = useNavigate()
  const D = useRef(donnees()).current
  const lu = lire(CLE, 'envoyee')
  const R = D.demande || {}
  const titreDemande = R.prestation ? R.prestation + (R.volume ? ' · ' + R.volume + ' écrans' : R.audit && R.appareil ? ' · ' + R.appareil : '') : 'Votre demande'
  const audit = !!R.audit
  const noms = audit ? ['Demande', 'Accord', 'Acompte', 'Audit', 'Rapport'] : NOMS
  const par = D.canal === 'E-mail' ? 'par e-mail' : 'sur WhatsApp'
  const fourch = R.fourchette || '425\u00a0000 – 575\u00a0000'
  const reel = !!R.dossier
  const [f, setF] = useState({ etat: ETATS[lu] ? lu : 'envoyee', vue: D.demande ? 'home' : 'nouveau', onglet: 'projet', draft: '', toast: messageDePaiement(), filtre: 'Toutes', modSel: 'Le budget', mod: '', raison: 'Le prix est trop élevé', ref: '', moyen: 'Wave', num: '77 123 45 67', retSel: 'Accueil', ret: '', nom: D.nom, waNum: D.wa, mail: D.mail, canal: D.canal })
  const [msgs, setMsgs] = useState([{ me: false, t: 'Bonjour' + (D.prenomCourt ? ' ' + D.prenomCourt : '') + ', votre demande est bien reçue. ' + (D.demande && D.demande.audit ? 'Nous vérifions que l’audit est faisable.' : 'Nous préparons votre devis.'), d: 'Aujourd’hui, 14 h 40' }, { me: true, t: 'Merci ! Pouvez-vous me dire quand je le reçois ?', d: 'Aujourd’hui, 14 h 52' }, { me: false, t: 'Sous 24 h, directement ici et sur WhatsApp.', d: 'Aujourd’hui, 14 h 55' }])
  const sc = useRef(null)
  const tm = useRef(0)
  const set = (o) => setF((p) => ({ ...p, ...o }))
  useEffect(() => { ecrire(CLE, f.etat) }, [f.etat])
  useEffect(() => {
    if (f.toast) tm.current = setTimeout(() => set({ toast: '' }), 4000)
    return () => clearTimeout(tm.current)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const act = useCallback((d) => () => {
    // vrai dossier : on part sur la page de paiement
    if (reel && d.v === 'paiement') {
      payer((t) => { set({ toast: t }); clearTimeout(tm.current); tm.current = setTimeout(() => set({ toast: '' }), 6000) })
      return
    }
    const ns = { toast: d.dl ? DL : d.t || '', vue: d.v || (D.demande ? 'home' : 'nouveau') }
    if (d.o) ns.onglet = d.o; else if (!d.v) ns.onglet = 'projet'
    if (d.e) { ns.etat = d.e; ecrire(CLE, d.e) }
    if (d.m) setMsgs((m) => m.concat([{ me: true, t: d.m, d: 'À l’instant' }]))
    set(ns)
    if (sc.current) sc.current.scrollTop = 0
    if (ns.toast) { clearTimeout(tm.current); tm.current = setTimeout(() => set({ toast: '' }), 3200) }
  }, [])
  const inp = (k) => (ev) => set({ [k]: ev.target.value })
  const { etat, vue, onglet } = f
  const e = audit && ETATS_AUDIT[etat] ? { ...ETATS[etat], ...ETATS_AUDIT[etat](infos()) } : montants(ETATS[etat], infos())
  const i = ORDER.indexOf(etat)
  const I = infos()
  const suite = audit ? ['envoyee', 'devis', 'acompte', 'maquettes', 'solde', 'termine'] : ORDER
  const ref = etat === 'refusee'
  const home = vue === 'home'
  const dl = act({ dl: 1 })
  const p1 = i >= 3, p2 = i >= 7, due1 = etat === 'acompte', due2 = etat === 'solde'
  const bd = (t) => st('display:inline-block;padding:5px 12px;border-radius:999px;font-size:14px;font-weight:600;' + (t === 'ok' ? 'background:#e4f3ea;color:#17613c' : t === 'due' ? 'background:#1c1220;color:#fff' : 'background:#efeaf2;color:#4a4050'))
  const J = [{ t: 'Demande envoyée', d: D.jour || 'Aujourd’hui' }]
  if (i >= 1 || ref) J.push({ t: I.x('Devis reçu', 'Audit confirmé'), d: '16 décembre' })
  if (ref) J.push({ t: I.x('Devis refusé', 'Demande refusée'), d: 'Aujourd’hui' })
  if (i >= 3) J.push({ t: 'Acompte reçu', d: 'Aujourd’hui, 15 h 40' })
  if (i >= 4) J.push({ t: I.x('Maquettes livrées', 'Rapport prêt'), d: 'Aujourd’hui, 16 h 05' })
  if (i >= 7) J.push({ t: I.x('Solde reçu, projet livré', 'Solde reçu, rapport livré'), d: 'Aujourd’hui, 16 h 30' })
  else if (!ref) J.push({ t: 'Prochaine étape', d: 'À venir', next: true })
  const payOk = act(etat === 'solde' ? { e: 'termine', t: I.x('Solde reçu, merci. Votre projet est livré.', 'Solde reçu, merci. Votre rapport est livré.') } : { e: 'maquettes', t: I.x('Acompte reçu, merci. Vos maquettes démarrent.', 'Acompte reçu, merci. L’audit démarre.') })
  const showDark = !!e.d

  const accueil = (
    <>
      <p style={st('margin:0 0 2px;font-size:15px;color:#6e6470')}>{D.prenomCourt ? 'Bonjour ' + D.prenomCourt + '.' : 'Bonjour.'}</p>
      <section style={st('position:relative;background:#fff;border-radius:28px;padding:22px 20px 20px;overflow:hidden')}>
        <div style={st(`position:absolute;left:0;top:0;right:0;height:6px;background:${e.c === '#fff' ? '#1c1220' : e.c === '#a1123f' ? '#d81e5b' : e.c}`)} />
        <p style={st('margin:0;font-size:14px;color:#6e6470')}>{titreDemande}</p>
        <span style={st(`display:inline-flex;align-items:center;gap:8px;margin:10px 0 14px;padding:6px 14px 6px 12px;border-radius:999px;font-size:14px;font-weight:600;background:${e.bg};color:${e.c}`)}><span style={st(`width:8px;height:8px;border-radius:4px;background:${e.c}`)} />{e.b}</span>
        <h1 style={st("margin:0 0 10px;font-family:'Kalnia',Georgia,serif;font-weight:400;font-size:32px;line-height:1.1")}>{e.t}</h1>
        <p style={st('margin:0 0 20px;font-size:16px;line-height:23px;color:#6e6470')}>{etat !== 'envoyee' ? e.x : audit ? `Elle est bien reçue. Sous 24 h ouvrées, nous vous confirmons ${par} que c’est faisable, au même prix.` : `Elle est bien reçue. Nous revenons vers vous ${par} avec un devis détaillé.`}</p>
        <div style={st('position:relative;width:310px;max-width:100%;height:68px;margin:0 0 18px')}>
          <svg width="310" height="48" viewBox="0 0 310 48" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0 }}>
            <path d="M20 24 Q53.75 4 87.5 24 T155 24 T222.5 24 T290 24" fill="none" stroke="#e3e3e8" strokeWidth="3" strokeLinecap="round" />
            <path d="M20 24 Q53.75 4 87.5 24 T155 24 T222.5 24 T290 24" pathLength="100" fill="none" stroke="#d81e5b" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${Math.max(0, Math.min(e.cur, 4)) * 25} 100`} />
          </svg>
          {noms.map((nom, k) => {
            const done = k < e.cur, cur = k === e.cur
            return (
              <div key={nom} style={st(`position:absolute;top:10px;left:${20 + k * 67.5 - 30}px;width:60px;text-align:center`)}>
                <span style={st(`display:flex;align-items:center;justify-content:center;width:28px;height:28px;margin:0 auto;border-radius:14px;box-sizing:border-box;font-size:14px;font-weight:700;color:#fff;background:${done ? '#d81e5b' : '#fff'};border:3px solid ${done || cur ? '#d81e5b' : '#cfc8d6'}`)}>{done ? '✓' : ''}</span>
                <span style={st(`display:block;margin-top:6px;font-size:12px;line-height:14px;font-weight:${cur ? 700 : 500};color:${cur ? '#d81e5b' : '#6e6470'}`)}>{nom}</span>
              </div>
            )
          })}
        </div>
        <button type="button" onClick={act(e.a1)} style={S.prim}>{e.c1}</button>
        {e.c2 && <button type="button" onClick={act(e.a2)} style={{ ...S.sec, marginTop: 10 }}>{e.c2}</button>}
      </section>

      {(showDark || etat === 'envoyee') && (
        <section style={st('margin-top:14px;background:#1c1220;border-radius:24px;padding:20px;color:#fff')}>
          <p style={{ ...S.lab, color: '#f48fb0' }}>{showDark ? e.d[0] : audit ? 'Le prix de votre audit' : 'Votre fourchette estimative'}</p>
          <p style={st('margin:8px 0 6px;font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.5px')}>{showDark ? e.d[1] : fourch}<span style={st('font-size:15px;font-weight:500;color:#d9d3dd;margin-left:6px')}>FCFA</span></p>
          <p style={st('margin:0;font-size:14px;line-height:20px;color:#d9d3dd')}>{showDark ? e.d[2] : audit ? 'Prix fixe. Rien à payer avant d’avoir accepté.' : 'Estimation indicative. Le devis définitif vous est transmis après l’étude de votre demande.'}</p>
        </section>
      )}

      {etat === 'envoyee' && (
        <section style={S.card}>
          <p style={S.lab}>Qui fait quoi</p>
          <div style={st('display:flex;gap:12px;margin:14px 0')}><span style={st('flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:18px;background:#e4f3ea;color:#17613c;font-weight:700')}>✓</span><div><p style={st('margin:0;font-size:16px;font-weight:600')}>À vous : rien pour l’instant</p><p style={st('margin:2px 0 0;font-size:14px;line-height:20px;color:#6e6470')}>Vous pouvez compléter votre besoin si vous voulez, sans obligation.</p></div></div>
          <div style={st('display:flex;gap:12px')}><span style={st('flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:18px;background:#fbe8ee;color:#a1123f;font-weight:700')}>…</span><div><p style={st('margin:0;font-size:16px;font-weight:600')}>{audit ? 'Chez nous : votre audit' : 'Chez nous : votre devis'}</p><p style={st('margin:2px 0 0;font-size:14px;line-height:20px;color:#6e6470')}>{audit ? 'Nous vérifions que l’audit est faisable. Réponse sous 24 h.' : 'Nous préparons le devis détaillé. Réponse sous 24 h.'}</p></div></div>
        </section>
      )}

      {etat === 'termine' && (
        <>
          <section style={S.card}>
            <p style={{ ...S.lab, marginBottom: 10 }}>{I.x('Vos livrables', 'Votre rapport')}</p>
            <LigneDoc nom="Fichiers sources" sous="Figma · 48 Mo" type="LIEN" go={dl} bord="border:1px solid #e3e3e8" />
            <LigneDoc nom="Charte et design system" sous="PDF · 12 pages" type="PDF" go={dl} bord="border:1px solid #e3e3e8" />
            <LigneDoc nom="Exports" sous="ZIP · 36 Mo" type="ZIP" go={dl} bord="border:1px solid #e3e3e8" />
          </section>
          <section style={S.card}>
            <h2 style={st("margin:0 0 6px;font-family:'Kalnia',Georgia,serif;font-weight:400;font-size:24px")}>Un autre projet ?</h2>
            <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>Votre prochaine demande démarre en 2 minutes.</p>
            <button type="button" onClick={act({ v: 'nouveau' })} style={S.sec}>Nouvelle demande</button>
          </section>
        </>
      )}

      {ref && (
        <section style={S.card}>
          <p style={{ ...S.lab, marginBottom: 10 }}>Ce qui reste disponible</p>
          <LigneDoc nom={I.x('Devis AIRA-2026-014', 'Audit AIRA-2026-014')} sous="PDF · 2 pages" type="PDF" go={act({ v: 'devis' })} bord="border:1px solid #e3e3e8" />
        </section>
      )}

      {!ref && etat !== 'termine' && (
        <section style={S.card}>
          <div style={st('display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px')}><p style={S.lab}>Ma demande</p><button type="button" onClick={act({ v: 'coordonnees' })} style={st('min-height:36px;padding:0;border:0;background:none;font-size:14px;font-weight:600;color:#d81e5b;text-decoration:underline')}>Modifier</button></div>
          {[['Prestation', R.prestation], ['Écrans', R.volume && R.complexite ? R.volume + ', ' + R.complexite.toLowerCase() : R.volume], ['Budget', R.budget], ['Délai', R.delai], ['Besoin', R.besoin]].filter(([, v]) => v).map(([k, v]) => (
            <div key={k} style={st('display:flex;gap:12px;padding:9px 0;border-top:1px solid #f0edf3')}><span style={st('flex:0 0 84px;font-size:14px;color:#6e6470')}>{k}</span><span style={st('flex:1 1 auto;font-size:15px;font-weight:600;line-height:20px')}>{v}</span></div>
          ))}
        </section>
      )}

      <section style={S.card}>
        <p style={S.lab}>Journal</p>
        <div style={{ marginTop: 14 }}>
          {J.map((j) => (
            <div key={j.t} style={st('display:flex;gap:12px;margin-bottom:14px')}><span style={st('flex:0 0 auto;width:12px;height:12px;margin-top:4px;border-radius:6px;box-sizing:border-box;' + (j.next ? 'border:2px solid #cfc8d6' : 'background:#d81e5b'))} /><div><p style={st('margin:0;font-size:16px;font-weight:600;line-height:20px')}>{j.t}</p><p style={st('margin:2px 0 0;font-size:14px;color:#6e6470')}>{j.d}</p></div></div>
          ))}
        </div>
      </section>
    </>
  )

  const echanges = (
    <>
      <h1 style={S.h1}>Échanges</h1>
      <p style={S.p15}>L’équipe AIRA. Réponse en général sous 24 h, du lundi au samedi.</p>
      <section style={st('background:#fff;border-radius:24px;padding:16px;display:flex;flex-direction:column;gap:10px')}>
        {msgs.map((m, k) => (
          <div key={k} style={st(`max-width:86%;padding:12px 14px;border-radius:18px;align-self:${m.me ? 'flex-end' : 'flex-start'};background:${m.me ? '#d81e5b' : '#f3f2f7'};color:${m.me ? '#fff' : '#1c1220'}`)}><p style={st('margin:0;font-size:16px;line-height:22px')}>{m.t}</p><p style={st(`margin:4px 0 0;font-size:12px;color:${m.me ? '#fde3ec' : '#6e6470'}`)}>{m.d}</p></div>
        ))}
      </section>
      <div style={st('display:flex;gap:8px;margin-top:12px')}>
        <label htmlFor="me-msg" className="me-sr">Votre message</label>
        <input id="me-msg" type="text" placeholder="Écrire un message…" value={f.draft} onChange={inp('draft')} style={st('flex:1 1 auto;min-width:0;min-height:52px;padding:0 18px;border:1.5px solid #cfc8d6;border-radius:999px;background:#fff;font-size:16px;color:#1c1220')} />
        <button type="button" onClick={() => { const t = f.draft.trim(); if (!t) return; setMsgs((m) => m.concat([{ me: true, t, d: 'À l’instant' }])); set({ draft: '' }) }} style={st('flex:0 0 auto;min-height:52px;padding:0 20px;border:0;border-radius:999px;background:#d81e5b;color:#fff;font-size:16px;font-weight:600')}>Envoyer</button>
      </div>
      <button type="button" onClick={act({ t: 'WhatsApp s’ouvrira ici avec votre conversation.' })} style={{ ...S.secB, marginTop: 12 }}>Continuer sur WhatsApp</button>
    </>
  )

  const paiements = (
    <>
      <h1 style={S.h1}>Paiements</h1>
      <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>{I.x('Total du devis', 'Prix de l’audit')} : {I.total} FCFA.</p>
      {[['Acompte · 50 %', p1, due1], ['Solde · 50 %', p2, due2]].map(([nom, ok, due]) => (
        <section key={nom} style={st('margin-bottom:12px;background:#fff;border-radius:24px;padding:20px')}>
          <p style={st('margin:0;font-size:14px;color:#6e6470')}>{nom}</p>
          <p style={st('margin:4px 0 12px;font-size:28px;line-height:34px;font-weight:700')}>{I.moitie}<span style={st('font-size:14px;font-weight:500;color:#6e6470;margin-left:6px')}>FCFA</span></p>
          <span style={bd(ok ? 'ok' : due ? 'due' : 'wait')}>{ok ? 'Payé' : due ? 'À régler' : 'À venir'}</span>
        </section>
      ))}
      {(due1 || due2) && <button type="button" onClick={act({ v: 'paiement' })} style={S.prim}>{due1 ? `Payer l’acompte · ${I.moitie} FCFA` : `Régler le solde · ${I.moitie} FCFA`}</button>}
      {p1 && <button type="button" onClick={act({ o: 'documents' })} style={{ ...S.secB, marginTop: 10 }}>Voir mon reçu</button>}
    </>
  )

  const documents = (
    <>
      <h1 style={S.h1}>Documents</h1>
      <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>Tout est là, à télécharger.</p>
      <LigneDoc nom="Récapitulatif de la demande" sous="Envoyé aujourd’hui" type="PDF" go={dl} />
      <LigneDoc nom={I.x('Devis AIRA-2026-014', 'Audit AIRA-2026-014')} sous={i >= 1 || ref ? I.total + ' FCFA' : I.x('Disponible quand le devis est prêt', 'Disponible après confirmation')} type="PDF" go={dl} op={i >= 1 || ref ? 1 : 0.5} />
      <LigneDoc nom="Reçu de l’acompte" sous={i >= 3 ? I.moitie + ' FCFA' : 'Disponible après paiement'} type="PDF" go={dl} op={i >= 3 ? 1 : 0.5} />
      <LigneDoc nom="Fichiers du projet" sous={i >= 7 ? I.x('Figma, charte et exports', 'Rapport PDF') : 'Livrés avec le solde'} type="ZIP" go={dl} op={i >= 7 ? 1 : 0.5} />
    </>
  )

  const L = (t) => <div key={t} style={st('display:flex;gap:10px;margin-top:12px;font-size:15px;line-height:20px')}><span style={st('color:#17613c;font-weight:700')}>✓</span><span>{t}</span></div>
  const ligne = (a, b, last) => <div style={st(`display:flex;justify-content:space-between;gap:12px;padding:12px 0;${last ? '' : 'border-bottom:1px solid #f0edf3'}`)}><span style={st('font-size:15px;line-height:20px')}>{a}</span><b style={st('font-size:15px;white-space:nowrap')}>{b}</b></div>
  const bouton = (t, go, style, extra) => <button type="button" onClick={go} style={{ ...style, ...extra }}>{t}</button>
  const payTitre = etat === 'solde' ? 'Payer le solde' : 'Payer l’acompte'

  const vues = {
    devis: (
      <>
        <h1 style={S.h1}>{I.x('Votre devis est prêt.', 'Votre audit est confirmé.')}</h1>
        <p style={S.p15}>{I.x('Prenez le temps de le lire. Rien ne démarre sans votre accord.', 'Le prix est fixe. Rien ne démarre sans votre accord.')}</p>
        <section style={st('background:#fff;border-radius:24px;padding:20px')}>
          <p style={S.lab}>Détail du devis · N° AIRA-2026-014</p>
          {ligne(I.ligne, I.total)}{ligne(I.x('Prototype cliquable', 'Rapport avec les priorités'), 'Inclus', true)}
          <div style={st('display:flex;justify-content:space-between;align-items:baseline;padding:14px 0 0;border-top:2px solid #1c1220')}><span style={st('font-size:16px;font-weight:700')}>Total</span><span style={st('font-size:26px;font-weight:700')}>{I.total}<span style={st('font-size:14px;font-weight:500;color:#6e6470;margin-left:6px')}>FCFA</span></span></div>
          <p style={st('margin:8px 0 0;font-size:14px;line-height:20px;color:#6e6470')}>Acompte {I.moitie} · Solde {I.moitie}. Valable jusqu’au 4 janvier.</p>
        </section>
        <section style={S.card}><p style={S.lab}>Ce qui est inclus</p>{[I.x('Maquettes de tous les écrans', 'Un parcours vérifié de bout en bout'), I.x('Une charte et un design system à votre image', 'Des corrections classées par priorité'), I.x('Un prototype cliquable à tester', 'Un rapport clair au format PDF'), 'Un suivi sur WhatsApp à chaque étape'].map(L)}</section>
        <div style={{ marginTop: 14 }}><LigneDoc nom={I.x('Devis AIRA-2026-014', 'Audit AIRA-2026-014')} sous="PDF · 2 pages" type="PDF" go={dl} /></div>
        {etat === 'devis' && (
          <div style={{ marginTop: 8 }}>
            {bouton('Accepter le devis', act({ e: 'acompte', t: 'Devis accepté. Place à l’acompte.' }), S.prim)}
            {bouton('Demander une modification', act({ v: 'devisModifier' }), S.secB, { marginTop: 10 })}
            <button type="button" onClick={act({ v: 'devisRefuser' })} style={st('display:block;margin:8px auto 0;min-height:48px;padding:0 12px;border:0;background:none;font-size:15px;font-weight:600;color:#b8174c;text-decoration:underline')}>{I.x('Refuser le devis', 'Refuser')}</button>
          </div>
        )}
      </>
    ),
    devisModifier: (
      <>
        <h1 style={S.h1}>Que faut-il ajuster ?</h1>
        <p style={S.p15}>Dites-nous ce qui ne convient pas, nous revenons avec une nouvelle version.</p>
        <div style={st('display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px')}><Puces liste={['Le périmètre', 'Le budget', 'Les délais', 'Autre chose']} val={f.modSel} on={(t) => set({ modSel: t })} /></div>
        <label htmlFor="me-mod" style={st('display:block;margin-bottom:8px;font-size:14px;font-weight:600')}>Précisions (facultatif)</label>
        <textarea id="me-mod" rows="5" placeholder="Ex. : retirer une prestation, changer l’ordre des étapes…" value={f.mod} onChange={inp('mod')} style={S.area} />
        {bouton('Envoyer ma demande', act({ o: 'echanges', m: `À ajuster sur le devis : ${f.modSel}. ${f.mod}`, t: 'Demande envoyée. Nous revenons avec une nouvelle version.' }), S.prim, { marginTop: 16 })}
        {bouton('Annuler', act({ v: 'devis' }), S.lien, { background: 'none', border: 0, width: 'auto' })}
      </>
    ),
    devisRefuser: (
      <>
        <h1 style={S.h1}>Vous souhaitez refuser ?</h1>
        <p style={S.p15}>Pas de souci. Une raison nous aide à mieux vous répondre la prochaine fois.</p>
        <Radios liste={['Le prix est trop élevé', 'Les délais ne conviennent pas', 'Je choisis un autre prestataire', 'Je n’ai plus besoin de ce projet']} val={f.raison} on={(t) => set({ raison: t })} />
        <label htmlFor="me-ref" style={st('display:block;margin:14px 0 8px;font-size:14px;font-weight:600')}>Un mot en plus (facultatif)</label>
        <textarea id="me-ref" rows="3" value={f.ref} onChange={inp('ref')} style={S.area} />
        {bouton('Confirmer le refus', act({ e: 'refusee', t: 'Devis refusé. La demande est clôturée.' }), S.prim, { marginTop: 16, background: '#b8174c' })}
        {bouton('Garder mon devis', act({ v: 'devis' }), S.secB, { marginTop: 10 })}
      </>
    ),
    paiement: (
      <>
        <h1 style={S.h1}>{payTitre}</h1>
        <section style={st('margin:12px 0 14px;background:#1c1220;border-radius:24px;padding:20px;color:#fff')}>
          <p style={{ ...S.lab, color: '#f48fb0' }}>Récapitulatif</p>
          <p style={st('margin:8px 0 4px;font-size:30px;line-height:36px;font-weight:700')}>{I.moitie}<span style={st('font-size:15px;font-weight:500;color:#d9d3dd;margin-left:6px')}>FCFA</span></p>
          <p style={st('margin:0;font-size:14px;color:#d9d3dd')}>Site vitrine · Création complète · {etat === 'solde' ? 'Solde 50 %' : 'Acompte 50 %'}</p>
        </section>
        <p style={{ ...S.lab, marginBottom: 10 }}>Moyen de paiement</p>
        <Radios liste={['Wave', 'Orange Money', 'Carte bancaire']} val={f.moyen} on={(t) => set({ moyen: t })} />
        <label htmlFor="me-num" style={st('display:block;margin:14px 0 8px;font-size:14px;font-weight:600')}>{f.moyen === 'Carte bancaire' ? 'Numéro de carte' : 'Numéro ' + f.moyen}</label>
        <input id="me-num" type="tel" value={f.num} onChange={inp('num')} style={{ ...S.inp, minHeight: 56, fontSize: 18, fontWeight: 600 }} />
        {bouton(`Payer ${I.moitie} FCFA`, payOk, S.prim, { marginTop: 18 })}
        <p style={st('margin:12px 0 0;text-align:center;font-size:14px;line-height:20px;color:#6e6470')}>Paiement sécurisé. Vous confirmez sur votre téléphone.</p>
        <button type="button" onClick={act({ v: 'paiementEchec' })} style={st('display:block;margin:4px auto 0;min-height:44px;padding:0 12px;border:0;background:none;font-size:14px;font-weight:600;color:#6e6470;text-decoration:underline')}>Simuler un échec</button>
      </>
    ),
    paiementEchec: (
      <>
        <div style={st('display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:28px;background:#fbe8ee;color:#b8174c;font-size:28px;font-weight:700')}>!</div>
        <h1 style={{ ...S.h1, marginTop: 14 }}>Le paiement n’a pas abouti.</h1>
        <p style={st('margin:0 0 16px;font-size:15px;line-height:22px;color:#6e6470')}>Rien n’a été débité. Vous pouvez réessayer, ou choisir un autre moyen de paiement.</p>
        {bouton('Réessayer', act({ v: 'paiement' }), S.prim)}
        {bouton('Changer de moyen', act({ v: 'paiement' }), S.secB, { marginTop: 10 })}
        <button type="button" onClick={act({ o: 'echanges' })} style={st('display:block;margin:6px auto 0;min-height:48px;padding:0 12px;border:0;background:none;font-size:15px;font-weight:600;color:#d81e5b;text-decoration:underline')}>Écrire à l’équipe</button>
        <section style={{ ...S.card, marginTop: 12 }}><p style={S.lab}>Causes fréquentes</p>{['Solde insuffisant sur le compte', 'Code de confirmation non validé à temps', 'Numéro différent de celui du compte'].map((t) => <p key={t} style={st('margin:10px 0 0;font-size:15px;line-height:21px')}>• {t}</p>)}</section>
      </>
    ),
    maquettes: (
      <>
        <h1 style={S.h1}>Vos maquettes sont prêtes.</h1>
        <p style={S.p15}>Regardez chaque écran à votre rythme. Validez, ou demandez des retouches.</p>
        <div className="me-m-defile">
          {[['Accueil', '78%', '52%', 110], ['Nos services', '64%', '70%', 70], ['Contact', '48%', '40%', 130]].map(([nom, w1, w2, hi], k) => (
            <div key={nom} style={st('flex:0 0 232px;scroll-snap-align:start')}>
              <div style={st('height:340px;border-radius:24px;background:#fff;border:1px solid #e3e3e8;padding:16px;box-sizing:border-box;overflow:hidden')}>
                <div style={st('display:flex;justify-content:space-between;align-items:center')}><span style={st('width:44px;height:8px;border-radius:4px;background:#1c1220')} /><span style={st('width:60px;height:8px;border-radius:4px;background:#cfc8d6')} /></div>
                <div style={st(`margin-top:22px;width:${w1};height:16px;border-radius:5px;background:#1c1220`)} /><div style={st(`margin-top:8px;width:${w2};height:16px;border-radius:5px;background:#1c1220`)} />
                <div style={st('margin-top:16px;height:7px;border-radius:4px;background:#e3e3e8')} /><div style={st('margin-top:7px;width:80%;height:7px;border-radius:4px;background:#e3e3e8')} />
                <div style={st(`margin-top:20px;height:${hi}px;border-radius:16px;background:#fbe8ee`)} /><div style={st('margin-top:18px;width:110px;height:34px;border-radius:17px;background:#d81e5b')} />
              </div>
              <p style={st('margin:10px 4px 0;font-size:16px;font-weight:600')}>{nom}</p><p style={st('margin:0 4px;font-size:14px;color:#6e6470')}>Écran {k + 1} sur 3</p>
            </div>
          ))}
        </div>
        <section style={{ ...S.card, marginTop: 12, padding: '18px 20px' }}><p style={S.lab}>Retouches · 2 tours inclus</p><p style={st('margin:8px 0 0;font-size:15px;color:#6e6470')}>Aucun tour utilisé pour le moment.</p></section>
        {bouton('Valider les maquettes', act({ e: 'prototype', t: 'Maquettes validées. Le prototype démarre.' }), S.prim, { marginTop: 16 })}
        {bouton('Demander des retouches', act({ v: 'retouches' }), S.secB, { marginTop: 10 })}
      </>
    ),
    retouches: (
      <>
        <h1 style={S.h1}>Que faut-il retoucher ?</h1>
        <p style={S.p15}>Choisissez l’écran concerné, puis dites-nous ce qui change.</p>
        <div style={st('display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px')}><Puces liste={['Accueil', 'Nos services', 'Contact', 'Tous les écrans']} val={f.retSel} on={(t) => set({ retSel: t })} /></div>
        <label htmlFor="me-ret" style={st('display:block;margin-bottom:8px;font-size:14px;font-weight:600')}>Votre demande</label>
        <textarea id="me-ret" rows="5" placeholder="Ex. : agrandir le titre et rapprocher le bouton du texte." value={f.ret} onChange={inp('ret')} style={S.area} />
        {bouton('Ajouter une capture ou un fichier', act({ v: 'retouches', t: 'L’ajout de fichier sera actif avec le serveur.' }), S.secB, { marginTop: 12 })}
        {bouton('Envoyer mes retouches', act({ e: 'maquettes', o: 'echanges', m: `Retouches sur ${f.retSel} : ${f.ret || 'à préciser'}.`, t: 'Retouches envoyées. Nous revenons vite.' }), S.prim, { marginTop: 16 })}
        {bouton('Annuler', act({ v: 'maquettes' }), S.lien, { background: 'none', border: 0, width: 'auto' })}
      </>
    ),
    prototype: (
      <>
        <h1 style={S.h1}>Votre prototype est cliquable.</h1>
        <p style={S.p15}>Testez-le comme un vrai visiteur. Dites-nous si quelque chose vous gêne.</p>
        <section style={st('background:#1c1220;border-radius:24px;padding:20px;text-align:center')}>
          <div style={st('width:150px;height:230px;margin:0 auto;border-radius:22px;background:#fff;padding:14px;box-sizing:border-box;text-align:left')}><div style={st('width:60%;height:12px;border-radius:4px;background:#1c1220')} /><div style={st('margin-top:14px;height:70px;border-radius:12px;background:#fbe8ee')} /><div style={st('margin-top:12px;height:6px;border-radius:3px;background:#e3e3e8')} /><div style={st('margin-top:6px;width:70%;height:6px;border-radius:3px;background:#e3e3e8')} /><div style={st('margin-top:14px;width:70px;height:26px;border-radius:13px;background:#d81e5b')} /></div>
          {bouton('Ouvrir le prototype', act({ v: 'prototype', t: 'Le prototype s’ouvrira ici dans un nouvel onglet.' }), S.prim, { marginTop: 16 })}
        </section>
        <section style={S.card}><p style={S.lab}>Comment le tester</p>{['Cliquez sur tous les boutons', 'Essayez depuis votre téléphone', 'Notez ce qui vous surprend'].map((t, k) => <div key={t} style={st('display:flex;gap:12px;margin-top:12px')}><b style={st('color:#d81e5b')}>{k + 1}</b><span style={st('font-size:15px;line-height:21px')}>{t}</span></div>)}</section>
        {etat === 'prototype' && bouton('Valider le prototype', act({ e: 'solde', t: 'Prototype validé. Dernière étape : le solde.' }), S.prim, { marginTop: 16 })}
        {bouton('Signaler un problème', act({ o: 'echanges' }), S.secB, { marginTop: 10 })}
      </>
    ),
    coordonnees: (
      <>
        <h1 style={S.h1}>Mes coordonnées</h1>
        <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>Nous vous écrivons uniquement ici.</p>
        {[['nom', 'Nom', 'text', 'nom'], ['wa', 'WhatsApp', 'tel', 'waNum'], ['mail', 'Adresse e-mail', 'email', 'mail']].map(([id, lab, type, k]) => (
          <div key={id}><label htmlFor={'me-' + id} style={st('display:block;margin:14px 0 6px;font-size:14px;font-weight:600')}>{lab}</label><input id={'me-' + id} type={type} value={f[k]} onChange={inp(k)} style={S.inp} /></div>
        ))}
        <p style={st('margin:18px 0 8px;font-size:14px;font-weight:600')}>Me prévenir par</p>
        <div style={st('display:flex;gap:8px')}><Puces liste={['WhatsApp', 'E-mail']} val={f.canal} on={(t) => set({ canal: t })} flex /></div>
        {bouton('Enregistrer', () => { ecrire('espace.profil', { nom: f.nom, wa: f.waNum, mail: f.mail, canal: f.canal }); act({ t: 'Coordonnées enregistrées.' })() }, S.prim, { marginTop: 22 })}
        {bouton('Annuler', act({}), S.lien, { background: 'none', border: 0, width: 'auto' })}
        <button type="button" onClick={() => { deconnecter(); navigate('/') }} style={st('display:block;margin:18px auto 0;min-height:48px;padding:0 12px;border:0;background:none;font-size:15px;font-weight:600;color:#b8174c;text-decoration:underline')}>Se déconnecter</button>
      </>
    ),
    nouveau: (
      <>
        <p style={st('margin:0;font-size:15px;color:#6e6470')}>{D.prenomCourt ? 'Bienvenue ' + D.prenomCourt : 'Bienvenue'}</p>
        <h1 style={{ ...S.h1, fontSize: 34 }}>Votre projet commence ici.</h1>
        <p style={st('margin:0 0 16px;font-size:15px;line-height:22px;color:#6e6470')}>Dites-nous ce qui bloque. Vous obtenez une fourchette de prix tout de suite, puis un devis détaillé.</p>
        <Link to="/devis" style={{ ...S.prim, textDecoration: 'none' }}>Démarrer mon projet</Link>
        <p style={{ ...S.lab, margin: '22px 0 10px' }}>Choisir par où commencer</p>
        {[['Création complète', 'Un site ou une application, de zéro.'], ['Refonte d’un existant', 'On repart de ce que vous avez.'], ['Audit UX/UI', 'Un diagnostic clair, avec des priorités.'], ['Design system', 'Une charte et des composants réutilisables.']].map(([n, s]) => (
          <Link key={n} to="/devis" style={st('display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;min-height:72px;margin-bottom:10px;padding:0 20px;border-radius:20px;background:#fff;color:#1c1220;text-decoration:none')}><span><span style={st('display:block;font-size:17px;font-weight:600')}>{n}</span><span style={st('display:block;margin-top:2px;font-size:14px;color:#6e6470')}>{s}</span></span><span style={st('color:#d81e5b;font-size:22px')}>›</span></Link>
        ))}
        <section style={S.card}><p style={S.lab}>Comment ça se passe</p>{[['1', 'Vous décrivez votre besoin', '4 questions, 2 minutes'], ['2', 'Vous voyez une fourchette', 'Tout de suite, sans engagement'], ['3', 'Nous préparons votre devis', 'Réponse sous 24 h'], ['4', 'Vous décidez', 'Rien ne démarre sans votre accord']].map(([n, t, s]) => <div key={n} style={st('display:flex;gap:12px;margin-top:14px')}><b style={st('flex:0 0 22px;color:#d81e5b')}>{n}</b><div><p style={st('margin:0;font-size:16px;font-weight:600')}>{t}</p><p style={st('margin:2px 0 0;font-size:14px;color:#6e6470')}>{s}</p></div></div>)}</section>
        <section style={S.card}><p style={S.lab}>Mes coordonnées</p><p style={st('margin:10px 0 0;font-size:16px;font-weight:600')}>WhatsApp {f.waNum}</p><button type="button" onClick={act({ v: 'coordonnees' })} style={st('min-height:44px;padding:0;border:0;background:none;font-size:15px;font-weight:600;color:#d81e5b;text-decoration:underline')}>Modifier mes coordonnées</button></section>
      </>
    ),
    demandes: (() => {
      const dem = [...(D.demande ? [{ nom: R.prestation || 'Ma demande', sous: titreDemande, etat: e.b, bg: e.bg, c: e.c, cours: etat !== 'termine' && etat !== 'refusee', actif: true, go: act({}) }] : []), ...D.audits.map((a) => ({ nom: 'Audit UX', sous: 'Demande du ' + (new Date(a.recue).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })), etat: 'Reçue', bg: '#fbe8ee', c: '#a1123f', cours: true, actif: false, go: act({ t: 'Votre audit est en préparation.' }) }))]
      const liste = dem.filter((d) => f.filtre === 'Toutes' || (f.filtre === 'En cours' && d.cours) || (f.filtre === 'Terminées' && !d.cours))
      return (
        <>
          <h1 style={S.h1}>Mes demandes</h1>
          <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>Toutes vos demandes, au même endroit.</p>
          <div style={st('display:flex;gap:8px;margin-bottom:14px')}><Puces liste={['Toutes', 'En cours', 'Terminées']} val={f.filtre} on={(t) => set({ filtre: t })} flex /></div>
          {liste.length === 0 && <p style={st('margin:0 0 14px;font-size:15px;color:#6e6470')}>Aucune demande dans cette liste.</p>}
          {liste.map((d) => (
            <section key={d.nom} style={st(`margin-bottom:12px;background:#fff;border-radius:24px;padding:20px;${d.actif ? 'border:2px solid #d81e5b' : ''}`)}>
              <p style={st('margin:0;font-size:18px;font-weight:600')}>{d.nom}</p><p style={st('margin:2px 0 12px;font-size:14px;color:#6e6470')}>{d.sous}</p>
              <span style={st(`display:inline-block;padding:5px 12px;border-radius:999px;font-size:14px;font-weight:600;background:${d.bg};color:${d.c}`)}>{d.etat}</span>
              <button type="button" onClick={d.go} style={{ ...S.sec, marginTop: 14, minHeight: 48 }}>Ouvrir</button>
            </section>
          ))}
          {bouton('Nouvelle demande', act({ v: 'nouveau' }), S.prim)}
        </>
      )
    })(),
  }

  const corps = home ? (onglet === 'echanges' ? echanges : onglet === 'paiements' ? paiements : onglet === 'documents' ? documents : accueil) : vues[vue]
  return (
    <div className="me-m">
      <div className="me-m__barre">
        <button type="button" onClick={() => navigate('/')} aria-label="AIRA, retour à l’accueil du site" style={st("border:0;background:none;padding:0;min-height:44px;font-family:'Kalnia',Georgia,serif;font-weight:400;font-size:24px;line-height:31px;color:#1c1220")}><Icone /></button>
        <button type="button" onClick={act({ v: 'demandes' })} style={st('display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 16px;border:1.5px solid #1c1220;border-radius:999px;background:#fff;font-size:14px;font-weight:600;color:#1c1220')}>Mes demandes<span style={st('display:inline-block;min-width:20px;height:20px;line-height:20px;border-radius:10px;background:#d81e5b;color:#fff;font-size:12px;text-align:center')}>{D.nbDemandes}</span></button>
      </div>
      <div ref={sc} className="me-m__corps">
        {!home && (D.demande || vue !== 'nouveau') && <Retour onClick={act(BACK[vue] || {})} label={BACK_LABEL[vue] || 'Retour'} />}
        {corps}
        {!reel && home && onglet === 'projet' && (
          <button type="button" onClick={() => { set({ etat: suite[(suite.indexOf(etat) + 1) % suite.length], toast: '' }) }} style={st('display:block;margin:10px auto 0;min-height:44px;padding:0 12px;border:0;background:none;font-size:14px;font-weight:600;color:#6e6470;text-decoration:underline')}>{i < 7 ? 'Démo : passer à l’étape suivante' : 'Démo : recommencer le parcours'}</button>
        )}
      </div>
      {home && (
        <nav className="me-m__onglets" aria-label="Sections de la demande">
          {TABS.map(([k, nom, d]) => (
            <button key={k} type="button" onClick={act({ o: k })} aria-current={onglet === k ? 'page' : undefined} style={st(`flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:56px;border:0;background:none;color:${onglet === k ? '#d81e5b' : '#6e6470'}`)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
              <span style={st('font-size:12px;font-weight:600')}>{nom}</span>
            </button>
          ))}
        </nav>
      )}
      {f.toast && <div role="status" className="me-m__toast" style={{ bottom: home ? 84 : 20 }}>{f.toast}</div>}
    </div>
  )
}
