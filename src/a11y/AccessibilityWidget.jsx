import { useEffect, useRef, useState } from 'react'
import { CONTRASTS, RATES, TEXT_SCALES, resetPrefs, setPrefs, usePrefs } from './prefs.js'
import { useCopy } from './i18n.ts'
import { LANGUAGE_OPTIONS, chooseLanguage } from './languages.jsx'
import { pause, play, speechSupported, stop, useSpeechState } from './speech.js'
import './a11y-widget.css'

/* The accessibility button in the signed-in top bar and the settings panel that drops down from
   it: language, text size, contrast, read aloud and reset. It sets preferences; the pages
   themselves carry the semantics, alt text and keyboard support. The button is a circle that
   slides open to show its label on hover or focus (a11y-widget.css). */

const COPY = {
  en: {
    trigger: 'Accessibility',
    triggerShort: 'Accessibility settings',
    title: 'Accessibility',
    collapse: 'Collapse accessibility settings',
    language: 'Language',
    textSize: 'Text size',
    contrast: 'Contrast',
    contrasts: { standard: 'Standard', high: 'High contrast', dark: 'Dark' },
    readAloud: 'Read aloud',
    play: 'Play, read this page aloud',
    resume: 'Resume reading',
    pause: 'Pause reading',
    speed: 'Reading speed',
    reset: 'Reset all',
  },
  fr: {
    trigger: 'Accessibilité',
    triggerShort: 'Paramètres d’accessibilité',
    title: 'Accessibilité',
    collapse: 'Réduire les paramètres d’accessibilité',
    language: 'Langue',
    textSize: 'Taille du texte',
    contrast: 'Contraste',
    contrasts: { standard: 'Standard', high: 'Contraste élevé', dark: 'Sombre' },
    readAloud: 'Lecture à voix haute',
    play: 'Lire cette page à voix haute',
    resume: 'Reprendre la lecture',
    pause: 'Mettre la lecture en pause',
    speed: 'Vitesse de lecture',
    reset: 'Tout réinitialiser',
  },
  de: {
    trigger: 'Barrierefreiheit',
    triggerShort: 'Einstellungen zur Barrierefreiheit',
    title: 'Barrierefreiheit',
    collapse: 'Einstellungen zur Barrierefreiheit einklappen',
    language: 'Sprache',
    textSize: 'Textgröße',
    contrast: 'Kontrast',
    contrasts: { standard: 'Standard', high: 'Hoher Kontrast', dark: 'Dunkel' },
    readAloud: 'Vorlesen',
    play: 'Abspielen, diese Seite vorlesen',
    resume: 'Vorlesen fortsetzen',
    pause: 'Vorlesen pausieren',
    speed: 'Lesegeschwindigkeit',
    reset: 'Alles zurücksetzen',
  },
  ar: {
    trigger: 'إمكانية الوصول',
    triggerShort: 'إعدادات إمكانية الوصول',
    title: 'إمكانية الوصول',
    collapse: 'طيّ إعدادات إمكانية الوصول',
    language: 'اللغة',
    textSize: 'حجم النص',
    contrast: 'التباين',
    contrasts: { standard: 'قياسي', high: 'تباين عالٍ', dark: 'داكن' },
    readAloud: 'القراءة بصوت عالٍ',
    play: 'تشغيل، قراءة هذه الصفحة بصوت عالٍ',
    resume: 'استئناف القراءة',
    pause: 'إيقاف القراءة مؤقتًا',
    speed: 'سرعة القراءة',
    reset: 'إعادة ضبط الكل',
  },
  'zh-Hans': {
    trigger: '无障碍',
    triggerShort: '无障碍设置',
    title: '无障碍',
    collapse: '收起无障碍设置',
    language: '语言',
    textSize: '文字大小',
    contrast: '对比度',
    contrasts: { standard: '标准', high: '高对比度', dark: '深色' },
    readAloud: '朗读',
    play: '播放，朗读此页面',
    resume: '继续朗读',
    pause: '暂停朗读',
    speed: '朗读速度',
    reset: '全部重置',
  },
}

// Each contrast preview always shows its own mode's colours, whatever mode is active
const PREVIEW = {
  standard: { bg: '#ffffff', text: '#141414', line: '#8a8a8a', accent: '#141414', border: '#cfcfcf' },
  high: { bg: '#000000', text: '#ffffff', line: '#ffffff', accent: '#ffff00', border: '#ffffff' },
  dark: { bg: '#121212', text: '#ededed', line: '#8a8a8a', accent: '#ededed', border: '#3d3d3d' },
}

const GLYPH_SIZES = { 1: 20, 1.5: 28, 2: 38 }

function Icon({ size = 20, children, filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const AccessibilityIcon = () => (
  <Icon size={24}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="7" r="1.2" fill="currentColor" />
    <path d="M7 10l5 1.2 5-1.2M12 11.2v3.6M12 14.8l-2.6 4M12 14.8l2.6 4" />
  </Icon>
)

const GlobeIcon = ({ size = 20 }) => (
  <Icon size={size}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
  </Icon>
)

const SpeakingHeadIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path
      d="M8.5 3A6 6 0 0 0 2.5 9c0 1.9.8 3.4 2 4.5V21h7v-2.5h1.8a1.7 1.7 0 0 0 1.7-1.7V14l1.4-.6-1.5-3.1A6.5 6.5 0 0 0 8.5 3z"
      fill="currentColor"
    />
    <path d="M18 8.5a4 4 0 0 1 0 5M20.5 6a8 8 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

function Section({ title, icon, children, ...rest }) {
  return (
    <div className="a11y-section" {...rest}>
      <h3 className="a11y-heading">
        {icon}
        <span>{title}</span>
      </h3>
      {children}
    </div>
  )
}

export default function AccessibilityWidget() {
  const prefs = usePrefs()
  const speech = useSpeechState()
  const t = useCopy(COPY)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const titleRef = useRef(null)

  // On open, focus moves to the panel heading
  useEffect(() => {
    if (open) titleRef.current?.focus()
  }, [open])

  // A click anywhere else closes the panel, as it does the account menu beside it
  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  // Leaving the page (or the signed-in area) ends read aloud
  useEffect(() => stop, [])

  function collapse() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation()
      collapse()
    }
  }

  // Changing speed stops playback; the next Play starts again at the new rate
  function chooseRate(rate) {
    stop()
    setPrefs({ rate })
  }

  function handleReset() {
    stop()
    resetPrefs()
  }

  const speaking = speech === 'speaking'

  return (
    <div className="a11y" ref={rootRef} onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        className="a11y-trigger"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((shown) => !shown)}
      >
        <AccessibilityIcon />
        <span className="a11y-trigger-reveal">
          <span className="a11y-trigger-clip">
            <span className="a11y-trigger-label">{t.trigger}</span>
          </span>
        </span>
        <span className="a11y-trigger-short">{t.triggerShort}</span>
      </button>

      {/* Kept in the page while collapsed so the trigger's aria-controls always points at it */}
      <section
        id="a11y-panel"
        className="a11y-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="a11y-title"
        hidden={!open}
      >
        <div className="a11y-header">
          <h2 id="a11y-title" className="a11y-title" tabIndex={-1} ref={titleRef}>
            {t.title}
          </h2>
          <button type="button" className="a11y-collapse" aria-label={t.collapse} aria-expanded="true" onClick={collapse}>
            <Icon>
              <path d="M6 15l6-6 6 6" />
            </Icon>
          </button>
        </div>

        <Section title={t.language} icon={<GlobeIcon size={18} />}>
          <div className="a11y-grid">
            {LANGUAGE_OPTIONS.map(({ code, name, icon }) => (
              <button
                key={code}
                type="button"
                className="a11y-option a11y-lang"
                lang={code}
                dir="auto"
                aria-pressed={prefs.lang === code}
                onClick={() => chooseLanguage(code)}
              >
                {icon}
                <span>{name}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section title={t.textSize}>
          <div className="a11y-grid">
            {TEXT_SCALES.map((scale) => (
              <button
                key={scale}
                type="button"
                className="a11y-option a11y-size"
                aria-pressed={prefs.textScale === scale}
                onClick={() => setPrefs({ textScale: scale })}
              >
                <span className="a11y-size-glyph" style={{ fontSize: GLYPH_SIZES[scale] }} aria-hidden="true">
                  aA
                </span>
                <span className="a11y-option-label" dir="ltr">{`${scale * 100}%`}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section title={t.contrast}>
          <div className="a11y-grid">
            {CONTRASTS.map((mode) => {
              const colours = PREVIEW[mode]
              return (
                <button
                  key={mode}
                  type="button"
                  className="a11y-option a11y-contrast"
                  aria-pressed={prefs.contrast === mode}
                  onClick={() => setPrefs({ contrast: mode })}
                >
                  <span
                    className="a11y-preview"
                    style={{ background: colours.bg, borderColor: colours.border }}
                    aria-hidden="true"
                  >
                    <span className="a11y-preview-heading" style={{ background: colours.text }} />
                    <span className="a11y-preview-line" style={{ background: colours.line, width: '90%' }} />
                    <span className="a11y-preview-line" style={{ background: colours.line, width: '60%' }} />
                    <span className="a11y-preview-button" style={{ background: colours.accent }} />
                  </span>
                  <span className="a11y-option-label">{t.contrasts[mode]}</span>
                </button>
              )
            })}
          </div>
        </Section>

        {speechSupported && (
          <Section title={t.readAloud} icon={<SpeakingHeadIcon />}>
            <div className="a11y-read">
              <button
                type="button"
                className="a11y-play"
                aria-label={speaking ? t.pause : speech === 'paused' ? t.resume : t.play}
                onClick={() => (speaking ? pause() : play(prefs.lang, prefs.rate))}
              >
                {speaking ? (
                  <Icon filled>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </Icon>
                ) : (
                  <Icon filled>
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
                  </Icon>
                )}
              </button>
              <div className="a11y-speeds" role="group" aria-label={t.speed}>
                {RATES.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    className="a11y-option a11y-speed"
                    dir="ltr"
                    aria-pressed={prefs.rate === rate}
                    onClick={() => chooseRate(rate)}
                  >
                    {`${rate}x`}
                  </button>
                ))}
              </div>
            </div>
          </Section>
        )}

        <div className="a11y-reset-row">
          <button type="button" className="a11y-reset" onClick={handleReset}>
            {t.reset}
          </button>
        </div>
      </section>

    </div>
  )
}
