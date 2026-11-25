import { useSyncExternalStore } from 'react'

/* Accessibility preferences for the signed-in area: language, text size, contrast and reading speed.
   They're saved in localStorage and applied to <html> (lang, dir, font-size, data-theme) only on
   signed-in pages; the landing and sign-in pages always render in English at the default settings.
   The inline script in index.html applies the same settings before the first paint, so keep the
   two in step (key, paths and attribute names). */

const KEY = 'omo-a11y'

export const LANGS = ['en', 'fr', 'de', 'ar', 'zh-Hans']
const RTL = ['ar']
export const TEXT_SCALES = [1, 1.5, 2]
export const CONTRASTS = ['standard', 'high', 'dark']
export const RATES = [0.75, 1, 1.25, 1.5]

// Every page behind the sign-in, including the dashboard and onboarding which check sign-in themselves
const SIGNED_IN_PATHS = ['/portal', '/profile', '/omoships', '/onboarding']
export const isSignedInPath = (pathname) =>
  SIGNED_IN_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))

function browserLang() {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const base = tag?.toLowerCase().split('-')[0]
    if (base === 'zh') return 'zh-Hans'
    if (LANGS.includes(base)) return base
  }
  return 'en'
}

function osContrast() {
  if (window.matchMedia?.('(prefers-contrast: more)').matches) return 'high'
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'standard'
}

// First-visit settings, also what Reset all returns to
export function firstVisitDefaults() {
  return { lang: browserLang(), textScale: 1, contrast: osContrast(), rate: 1 }
}

// Saved values that aren't one of the options (an old or hand-edited entry) fall back to the default
function sanitise(saved) {
  const prefs = firstVisitDefaults()
  if (LANGS.includes(saved?.lang)) prefs.lang = saved.lang
  if (TEXT_SCALES.includes(saved?.textScale)) prefs.textScale = saved.textScale
  if (CONTRASTS.includes(saved?.contrast)) prefs.contrast = saved.contrast
  if (RATES.includes(saved?.rate)) prefs.rate = saved.rate
  return prefs
}

function loadPrefs() {
  try {
    return sanitise(JSON.parse(localStorage.getItem(KEY) || '{}'))
  } catch {
    return firstVisitDefaults()
  }
}

let prefs = loadPrefs()
let active = false // true while a signed-in page is showing
const listeners = new Set()

function applyToDocument() {
  const root = document.documentElement
  const shown = active ? prefs : { lang: 'en', textScale: 1, contrast: null }
  root.lang = shown.lang
  root.dir = RTL.includes(shown.lang) ? 'rtl' : 'ltr'
  root.style.fontSize = shown.textScale === 1 ? '' : `${shown.textScale * 100}%`
  if (shown.contrast) root.dataset.theme = shown.contrast
  else delete root.dataset.theme
}

function notify() {
  for (const listener of listeners) listener()
}

/** @returns {{ lang: import('./i18n').Lang, textScale: number, contrast: string, rate: number }} */
export const getPrefs = () => prefs

export function setPrefs(patch) {
  prefs = { ...prefs, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    /* storage unavailable: the choice still applies for this visit */
  }
  applyToDocument()
  notify()
}

export function resetPrefs() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* storage unavailable */
  }
  prefs = firstVisitDefaults()
  applyToDocument()
  notify()
}

// Called by App on every navigation: signed-in pages get the saved settings, the rest the defaults
export function setSignedInActive(isActive) {
  if (active === isActive) return
  active = isActive
  applyToDocument()
}

// Another tab changed the settings: follow it
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== null) return
    prefs = loadPrefs()
    applyToDocument()
    notify()
  })
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** @returns {{ lang: import('./i18n').Lang, textScale: number, contrast: string, rate: number }} */
export function usePrefs() {
  return useSyncExternalStore(subscribe, getPrefs)
}
