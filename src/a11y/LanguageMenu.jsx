import { useEffect, useId, useRef, useState } from 'react'
import { useCopy, useLang } from './i18n.ts'
import { LANGUAGE_OPTIONS, chooseLanguage } from './languages.jsx'
import { GlobeIcon } from './AccessibilityWidget.jsx'

/* Globe button in the signed-in top bar: the same language choice as the accessibility panel,
   one click from the top of every page (disclosure pattern: Escape or a click outside closes). */

const COPY = {
  en: { label: 'Change language' },
  fr: { label: 'Changer de langue' },
  de: { label: 'Sprache ändern' },
  ar: { label: 'تغيير اللغة' },
  'zh-Hans': { label: '切换语言' },
}

const CODES = { en: 'EN', fr: 'FR', de: 'DE', ar: 'ع', 'zh-Hans': '中' }

export default function LanguageMenu() {
  const id = useId()
  const t = useCopy(COPY)
  const lang = useLang()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!open) return
    listRef.current?.querySelector('[aria-pressed="true"]')?.focus()
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  function closeAndReturnFocus() {
    setOpen(false)
    buttonRef.current?.focus()
  }

  return (
    <div
      className="lang-menu"
      ref={rootRef}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault()
          closeAndReturnFocus()
        }
      }}
      onBlur={(event) => {
        if (open && !rootRef.current?.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="lang-menu-button"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => setOpen((shown) => !shown)}
      >
        <GlobeIcon />
        <span className="portal-vh">{t.label}</span>
        <span className="lang-menu-code" lang={lang}>{CODES[lang]}</span>
      </button>
      {open && (
        <ul className="lang-menu-list" id={`${id}-list`} ref={listRef}>
          {LANGUAGE_OPTIONS.map(({ code, name, icon }) => (
            <li key={code}>
              <button
                type="button"
                className="lang-menu-option"
                lang={code}
                dir="auto"
                aria-pressed={lang === code}
                onClick={() => {
                  chooseLanguage(code)
                  closeAndReturnFocus()
                }}
              >
                {icon}
                <span>{name}</span>
                {lang === code && (
                  <svg className="lang-menu-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
