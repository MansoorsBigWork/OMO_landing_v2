import { useId } from 'react'
import { setPrefs } from './prefs.js'
import { stop } from './speech.js'

/* The five site languages, each named in its own script (never translated). English, French,
   German and Chinese (Simplified, as written in China) show flags; Arabic is spoken across many
   countries, so it shows a badge with a letter of its script instead. All icons are decorative. */

function UkFlag() {
  const id = useId()
  return (
    <svg className="a11y-flag" width="16" height="11" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true">
      <clipPath id={`${id}-t`}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0h60v30H0z" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" clipPath={`url(#${id}-t)`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}

function UsFlag() {
  return (
    <svg className="a11y-flag" width="16" height="11" viewBox="0 0 19 13" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0h19v13H0z" fill="#B22234" />
      <path d="M0 1.5h19M0 3.5h19M0 5.5h19M0 7.5h19M0 9.5h19M0 11.5h19" stroke="#fff" strokeWidth="1" />
      <path d="M0 0h7.6v7H0z" fill="#3C3B6E" />
    </svg>
  )
}

function FrFlag() {
  return (
    <svg className="a11y-flag" width="18" height="12" viewBox="0 0 3 2" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0h1v2H0z" fill="#002654" />
      <path d="M1 0h1v2H1z" fill="#fff" />
      <path d="M2 0h1v2H2z" fill="#CE1126" />
    </svg>
  )
}

function DeFlag() {
  return (
    <svg className="a11y-flag" width="18" height="12" viewBox="0 0 5 3" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0h5v1H0z" fill="#000" />
      <path d="M0 1h5v1H0z" fill="#DD0000" />
      <path d="M0 2h5v1H0z" fill="#FFCE00" />
    </svg>
  )
}

// Five-pointed star centred on (cx, cy), first point at `angle` degrees from straight up
function star(cx, cy, r, angle = 0) {
  return Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.382 : r
    const a = ((angle + i * 36) * Math.PI) / 180
    return `${(cx + radius * Math.sin(a)).toFixed(2)},${(cy - radius * Math.cos(a)).toFixed(2)}`
  }).join(' ')
}

// Each small star points at the large one
const CN_SMALL_STARS = [
  [10, 2, 23],
  [12, 4, 45],
  [12, 7, 70],
  [10, 9, 98],
].map(([x, y, angle]) => star(x, y, 1, angle))

function CnFlag() {
  return (
    <svg className="a11y-flag" width="18" height="12" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0h30v20H0z" fill="#EE1C25" />
      <polygon points={star(5, 5, 3)} fill="#FFFF00" />
      {CN_SMALL_STARS.map((points) => (
        <polygon key={points} points={points} fill="#FFFF00" />
      ))}
    </svg>
  )
}

function ScriptBadge({ glyph, lang }) {
  return (
    <span className="a11y-script" lang={lang} aria-hidden="true">
      {glyph}
    </span>
  )
}

export const LANGUAGE_OPTIONS = [
  { code: 'en', name: 'English', icon: <span className="a11y-flags"><UkFlag /><UsFlag /></span> },
  { code: 'fr', name: 'Français', icon: <FrFlag /> },
  { code: 'de', name: 'Deutsch', icon: <DeFlag /> },
  { code: 'ar', name: 'العربية', icon: <ScriptBadge glyph="ع" lang="ar" /> },
  { code: 'zh-Hans', name: '中文', icon: <CnFlag /> },
]

// Switching language stops read aloud, which would otherwise carry on in the old language
export function chooseLanguage(code) {
  stop()
  setPrefs({ lang: code })
}
