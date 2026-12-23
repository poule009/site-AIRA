import { useEffect, useRef, useState } from 'react'

const DUREE_MAX = 120
const Reconnaissance = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)

export const joindre = (a, b) => (a && b.trim() ? a.replace(/\s*$/, ' ') : a) + b.trim()

// Enregistre la voix et, quand le navigateur le permet, l'écrit en même temps (français).
// onPhrase reçoit chaque phrase terminée, onFin l'enregistrement { url, duree }.
export function useVocal({ onPhrase, onFin, ondes }) {
  const [etat, setEtat] = useState('repos') // repos | ecoute
  const [provisoire, setProvisoire] = useState('')
  const [secondes, setSecondes] = useState(0)
  const [direct, setDirect] = useState(true)
  const [refus, setRefus] = useState(false)
  const s = useRef({})
  const retours = useRef({})
  retours.current = { onPhrase, onFin }

  const liberer = () => {
    const x = s.current
    clearInterval(x.minuteur)
    x.flux?.getTracks().forEach((p) => p.stop())
    x.audio?.close()
    if (x.reco) { x.reco.onend = null; try { x.reco.stop() } catch { /* déjà arrêtée */ } }
    x.flux = x.audio = null
  }

  const arreter = () => {
    const x = s.current
    if (!x.actif) return
    x.actif = false
    clearInterval(x.minuteur)
    try { x.reco?.stop() } catch { /* déjà arrêtée */ }
    if (x.magneto?.state === 'recording') x.magneto.stop()
  }

  const ecrireEnDirect = () => {
    if (!Reconnaissance) { setDirect(false); return }
    const x = s.current
    const reco = new Reconnaissance()
    reco.lang = 'fr-FR'
    reco.interimResults = true
    // Android répète les phrases en écoute continue : on y écoute phrase par phrase.
    reco.continuous = !/Android/i.test(navigator.userAgent)
    let panne = false
    reco.onresult = (e) => {
      let enCours = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) retours.current.onPhrase(r[0].transcript)
        else enCours += r[0].transcript
      }
      setProvisoire(enCours)
    }
    reco.onerror = (e) => {
      if (e.error !== 'no-speech' && e.error !== 'aborted') { panne = true; setDirect(false) }
    }
    reco.onend = () => {
      setProvisoire('')
      if (x.actif && !panne) try { reco.start() } catch { setDirect(false) }
    }
    x.reco = reco
    try { reco.start() } catch { setDirect(false) }
  }

  const demarrer = async () => {
    const x = s.current
    if (x.actif || x.attente) return
    x.attente = true
    setRefus(false)
    try {
      x.flux = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (x.parti) { liberer(); return }
      const morceaux = []
      const magneto = new MediaRecorder(x.flux)
      const debut = Date.now()
      magneto.ondataavailable = (e) => morceaux.push(e.data)
      magneto.onstop = () => {
        liberer()
        if (x.parti) return
        const duree = Math.max(1, Math.round((Date.now() - debut) / 1000))
        const blob = new Blob(morceaux, { type: magneto.mimeType })
        retours.current.onFin({ url: URL.createObjectURL(blob), duree, blob })
        setProvisoire('')
        setEtat('repos')
      }
      magneto.start()
      x.magneto = magneto
      x.actif = true

      x.audio = new (window.AudioContext || window.webkitAudioContext)()
      const analyse = x.audio.createAnalyser()
      analyse.fftSize = 64
      x.audio.createMediaStreamSource(x.flux).connect(analyse)
      const niveaux = new Uint8Array(analyse.frequencyBinCount)
      // La vague est dessinée directement, sans redessiner la page à chaque image.
      x.minuteur = setInterval(() => {
        const t = Math.floor((Date.now() - debut) / 1000)
        setSecondes(t)
        analyse.getByteFrequencyData(niveaux)
        const barres = ondes.current?.children || []
        for (let i = 0; i < barres.length; i++) barres[i].style.transform = `scaleY(${0.15 + niveaux[i % 20] / 300})`
        if (t >= DUREE_MAX) arreter()
      }, 100)

      setSecondes(0)
      setDirect(true)
      setEtat('ecoute')
      ecrireEnDirect()
    } catch {
      x.actif = false
      liberer()
      setRefus(true)
    } finally {
      x.attente = false
    }
  }

  useEffect(() => {
    s.current.parti = false
    return () => { s.current.parti = true; s.current.actif = false; liberer() }
  }, [])

  return { ecoute: etat === 'ecoute', provisoire, secondes, direct, refus, demarrer, arreter }
}
