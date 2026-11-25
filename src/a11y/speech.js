import { useSyncExternalStore } from 'react'

/* Read aloud with the browser's own speech (Web Speech API): no backend, no key.
   Reads the page's <main>. The text is queued in sentence-sized pieces because Chrome stops a
   single long utterance after about 15 seconds. state is 'idle', 'speaking' or 'paused'. */

export const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

let state = 'idle'
let run = 0 // bumped on every stop, so callbacks from cancelled utterances are ignored
const listeners = new Set()

function setState(next) {
  state = next
  for (const listener of listeners) listener()
}

// Sentences grouped up to about 220 characters; a longer sentence is split at spaces
function pieces(text) {
  const sentences = text.replace(/\s+/g, ' ').trim().match(/[^.!?。！？؟]+[.!?。！？؟]*\s*/g) ?? []
  const out = []
  let current = ''
  for (const sentence of sentences) {
    if ((current + sentence).length > 220 && current) {
      out.push(current)
      current = ''
    }
    if (sentence.length > 220) {
      for (const word of sentence.split(' ')) {
        if ((current + word).length > 220 && current) {
          out.push(current)
          current = ''
        }
        current += `${word} `
      }
    } else current += sentence
  }
  if (current.trim()) out.push(current)
  return out
}

// Speech voices tag Simplified Chinese as zh-CN
const speechLang = (lang) => (lang === 'zh-Hans' ? 'zh-CN' : lang)

function voiceFor(lang) {
  const base = lang.split('-')[0].toLowerCase()
  const voices = speechSynthesis.getVoices()
  return (
    voices.find((voice) => voice.lang.replace('_', '-').toLowerCase() === lang.toLowerCase()) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(base))
  )
}

export function play(lang, rate) {
  if (!speechSupported) return
  if (state === 'paused') {
    speechSynthesis.resume()
    setState('speaking')
    return
  }
  stop()
  const text = document.querySelector('main')?.innerText ?? ''
  const parts = pieces(text)
  if (!parts.length) return
  const thisRun = run
  const voice = voiceFor(speechLang(lang))
  parts.forEach((part, index) => {
    const utterance = new SpeechSynthesisUtterance(part)
    utterance.lang = speechLang(lang)
    utterance.rate = rate
    if (voice) utterance.voice = voice
    if (index === parts.length - 1) {
      utterance.onend = () => {
        if (run === thisRun) setState('idle')
      }
    }
    utterance.onerror = (event) => {
      if (run === thisRun && event.error !== 'interrupted' && event.error !== 'canceled') stop()
    }
    speechSynthesis.speak(utterance)
  })
  setState('speaking')
}

export function pause() {
  if (!speechSupported || state !== 'speaking') return
  speechSynthesis.pause()
  setState('paused')
}

export function stop() {
  if (!speechSupported) return
  run += 1
  speechSynthesis.cancel()
  // A cancelled pause leaves some browsers paused, which would mute the next play
  speechSynthesis.resume()
  if (state !== 'idle') setState('idle')
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useSpeechState() {
  return useSyncExternalStore(subscribe, () => state)
}
