import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCopy } from '../a11y/i18n.ts'

const PROFILE_ICON = 'M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
const COMPANY_ICON = 'M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M15 9h2a2 2 0 0 1 2 2v10M9 7h2M9 11h2M9 15h2'

const COPY = {
  en: {
    account: 'Your account',
    soon: 'Soon',
    logOut: 'Log out',
    items: { profile: 'Profile', information: 'Information', achievements: 'Achievements', results: 'Results', company: 'Company details' },
  },
  fr: {
    account: 'Votre compte',
    soon: 'Bientôt',
    logOut: 'Se déconnecter',
    items: { profile: 'Profil', information: 'Informations', achievements: 'Réussites', results: 'Résultats', company: 'Informations sur l’entreprise' },
  },
  de: {
    account: 'Ihr Konto',
    soon: 'Bald',
    logOut: 'Abmelden',
    items: { profile: 'Profil', information: 'Informationen', achievements: 'Erfolge', results: 'Ergebnisse', company: 'Unternehmensdaten' },
  },
  ar: {
    account: 'حسابك',
    soon: 'قريبًا',
    logOut: 'تسجيل الخروج',
    items: { profile: 'الملف الشخصي', information: 'معلومات', achievements: 'الإنجازات', results: 'النتائج', company: 'بيانات الشركة' },
  },
  'zh-Hans': {
    account: '你的账户',
    soon: '即将推出',
    logOut: '退出登录',
    items: { profile: '个人资料', information: '信息', achievements: '成就', results: '成绩', company: '公司信息' },
  },
}

/* Menu items above Log out: { key, icon, to } links, or { key, icon, soon: true } for
   sections without pages yet (shown so people can see what's coming, but not clickable).
   key names the item's label in COPY.items. */
export const STUDENT_MENU = [
  { key: 'profile', icon: PROFILE_ICON, to: '/profile' },
  { key: 'information', icon: 'M12 11v6M12 7.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', soon: true },
  { key: 'achievements', icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3', soon: true },
  { key: 'results', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2', soon: true },
]
export const EMPLOYER_MENU = [{ key: 'company', icon: COMPANY_ICON, to: '/portal/company' }]
const LOG_OUT_ICON = 'M15 12H3M7 8l-4 4 4 4M11 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8'

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function initialsOf(name) {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return ''
  return (parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : '')).toUpperCase()
}

/* Round avatar in the header that opens the account menu (menu-button pattern: arrows, Home/End, Escape). */
export default function ProfileMenu({ name, email, onSignOut, items = STUDENT_MENU }) {
  const id = useId()
  const t = useCopy(COPY)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const itemsRef = useRef([])
  const initials = initialsOf(name)

  // Close on a click or tap anywhere else
  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  // Focus the first enabled item when the menu opens
  useEffect(() => {
    if (open) itemsRef.current.find((item) => item && !item.disabled)?.focus()
  }, [open])

  function closeAndReturnFocus() {
    setOpen(false)
    buttonRef.current?.focus()
  }

  function handleMenuKeyDown(event) {
    const items = itemsRef.current.filter((item) => item && !item.disabled)
    const index = items.indexOf(document.activeElement)
    const moveTo = (next) => {
      event.preventDefault()
      items[(next + items.length) % items.length]?.focus()
    }
    if (event.key === 'ArrowDown') moveTo(index + 1)
    else if (event.key === 'ArrowUp') moveTo(index - 1)
    else if (event.key === 'Home') moveTo(0)
    else if (event.key === 'End') moveTo(items.length - 1)
    else if (event.key === 'Escape') {
      event.preventDefault()
      closeAndReturnFocus()
    } else if (event.key === 'Tab') setOpen(false)
  }

  return (
    <div className="pm" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="pm-avatar"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        aria-label={t.account}
        onClick={() => setOpen((shown) => !shown)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        {initials ? <span className="ph-no-capture">{initials}</span> : <Icon d="M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />}
      </button>

      {open && (
        <div className="pm-menu" id={`${id}-menu`} role="menu" aria-label={t.account} onKeyDown={handleMenuKeyDown}>
          <div className="pm-who ph-no-capture">
            <span className="pm-avatar pm-avatar-lg" aria-hidden="true">{initials || '?'}</span>
            <div>
              <p className="pm-name">{name || t.account}</p>
              {email && <p className="pm-email">{email}</p>}
            </div>
          </div>

          {items.map(({ key, icon, to, soon }, index) => (
            <button
              key={key}
              ref={(el) => (itemsRef.current[index] = el)}
              type="button"
              role="menuitem"
              className="pm-item"
              aria-disabled={soon ? 'true' : undefined}
              tabIndex={-1}
              onClick={
                soon
                  ? undefined
                  : () => {
                      setOpen(false)
                      navigate(to)
                    }
              }
            >
              <Icon d={icon} />
              <span>{t.items[key]}</span>
              {soon && <span className="pm-soon">{t.soon}</span>}
            </button>
          ))}

          <div className="pm-divider" role="separator" />
          <button
            ref={(el) => (itemsRef.current[items.length] = el)}
            type="button"
            role="menuitem"
            className="pm-item pm-item-danger"
            tabIndex={-1}
            onClick={onSignOut}
          >
            <Icon d={LOG_OUT_ICON} />
            <span>{t.logOut}</span>
          </button>
        </div>
      )}
    </div>
  )
}
